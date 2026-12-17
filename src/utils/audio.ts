// Ambient Synthesizer using Web Audio API to create a relaxing reading atmosphere.
export class AmbientSynth {
  private ctx: AudioContext | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private droneOsc1: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;
  private mainGain: GainNode | null = null;
  private isPlaying = false;

  public toggle(play: boolean) {
    if (play) {
      this.start();
    } else {
      this.stop();
    }
  }

  public getIsPlaying() {
    return this.isPlaying;
  }

  private start() {
    if (this.isPlaying) return;

    try {
      // Initialize AudioContext
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;

      this.ctx = new AudioContextClass();
      
      // Main gain node to control overall volume
      this.mainGain = this.ctx.createGain();
      this.mainGain.gain.setValueAtTime(0, this.ctx.currentTime);
      this.mainGain.gain.linearRampToValueAtTime(0.08, this.ctx.currentTime + 1.5); // Fade-in

      // Create Brown Noise for the rain effect
      const bufferSize = 2 * this.ctx.sampleRate;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        // Brown noise filter approximation
        output[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = output[i];
        output[i] *= 3.5; // Amplify slightly
      }

      this.noiseSource = this.ctx.createBufferSource();
      this.noiseSource.buffer = noiseBuffer;
      this.noiseSource.loop = true;

      // Filter to shape the brown noise into a soft rain sound
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(850, this.ctx.currentTime);

      this.noiseSource.connect(filter);
      filter.connect(this.mainGain);

      // Warm Drone 1 (Low G chord base: G2, 98Hz)
      this.droneOsc1 = this.ctx.createOscillator();
      this.droneOsc1.type = "sine";
      this.droneOsc1.frequency.setValueAtTime(98, this.ctx.currentTime);
      
      const droneGain1 = this.ctx.createGain();
      droneGain1.gain.setValueAtTime(0.015, this.ctx.currentTime);
      this.droneOsc1.connect(droneGain1);
      droneGain1.connect(this.mainGain);

      // Warm Drone 2 (Fifth: D3, 146.8Hz)
      this.droneOsc2 = this.ctx.createOscillator();
      this.droneOsc2.type = "sine";
      this.droneOsc2.frequency.setValueAtTime(146.8, this.ctx.currentTime);
      
      const droneGain2 = this.ctx.createGain();
      droneGain2.gain.setValueAtTime(0.01, this.ctx.currentTime);
      this.droneOsc2.connect(droneGain2);
      droneGain2.connect(this.mainGain);

      // Connect to output destination
      this.mainGain.connect(this.ctx.destination);

      // Start all sound sources
      this.noiseSource.start();
      this.droneOsc1.start();
      this.droneOsc2.start();

      this.isPlaying = true;
    } catch (err) {
      console.error("Failed to initialize or start Web Audio API synth:", err);
    }
  }

  private stop() {
    if (!this.isPlaying || !this.ctx) return;

    try {
      const stopTime = this.ctx.currentTime + 1.0; // 1 second fade-out
      if (this.mainGain) {
        this.mainGain.gain.setValueAtTime(this.mainGain.gain.value, this.ctx.currentTime);
        this.mainGain.gain.linearRampToValueAtTime(0, stopTime);
      }

      setTimeout(() => {
        try {
          if (this.noiseSource) this.noiseSource.stop();
          if (this.droneOsc1) this.droneOsc1.stop();
          if (this.droneOsc2) this.droneOsc2.stop();
          if (this.ctx) this.ctx.close();
          this.isPlaying = false;
        } catch (e) {
          // ignore already stopped contexts
        }
      }, 1100);
    } catch (err) {
      console.error("Failed to stop Web Audio API synth:", err);
    }
  }
}
