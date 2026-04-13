/**
 * Simple Web Audio API synth for cute sounds
 */

class SoundManager {
  private ctx: AudioContext | null = null;

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  private playTone(freq: number, type: OscillatorType, duration: number, volume: number = 0.1) {
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

    gain.gain.setValueAtTime(volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  playClick() {
    // A short, high-pitched "pop"
    this.playTone(800, 'sine', 0.1, 0.05);
  }

  speak(text: string) {
    if (!window.speechSynthesis) return;
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Try to find a crisp female voice
    const voices = window.speechSynthesis.getVoices();
    const femaleVoice = voices.find(v => 
      (v.name.includes('Female') || v.name.includes('Girl') || v.name.includes('Xiaoxiao') || v.name.includes('Google US English')) && 
      (v.lang.includes('en') || v.lang.includes('zh'))
    );
    
    if (femaleVoice) {
      utterance.voice = femaleVoice;
    }

    utterance.lang = 'en-US';
    utterance.rate = 1.1;
    utterance.pitch = 1.2;
    window.speechSynthesis.speak(utterance);
  }

  playGood() {
    this.speak('Good!');
  }

  playError() {
    this.playTone(150, 'triangle', 0.2, 0.1);
    this.speak('Oh');
  }

  playWin() {
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 'sine', 0.3, 0.1), i * 150);
    });
    setTimeout(() => this.speak('Perfect!'), 600);
  }
}

export const sounds = new SoundManager();
