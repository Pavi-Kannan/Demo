// Tiny controller: toggles dancing class and plays a simple beat using WebAudio
document.addEventListener('DOMContentLoaded', ()=> {
  const robot = document.getElementById('robot');
  const danceBtn = document.getElementById('danceBtn');
  const tempo = document.getElementById('tempo');
  const beatToggle = document.getElementById('beatToggle');

  let dancing = false;
  let audioCtx, intervalId;

  function setTempo(v){
    // define CSS animation duration in seconds (faster when larger tempo)
    const duration = (60 / v).toFixed(3) + 's';
    robot.style.setProperty('--dur', duration);
  }
  setTempo(tempo.value);

  tempo.addEventListener('input', ()=> {
    setTempo(tempo.value);
    if(dancing && beatToggle.checked){
      restartBeat();
    }
  });

  danceBtn.addEventListener('click', ()=> {
    dancing = !dancing;
    document.body.classList.toggle('dancing', dancing);
    if(dancing && beatToggle.checked) startBeat();
    else stopBeat();
    danceBtn.textContent = dancing ? 'Stop' : 'Dance';
  });

  function startBeat(){
    stopBeat();
    if(!window.AudioContext && !window.webkitAudioContext) return;
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const bpm = Number(tempo.value);
    const interval = (60 / bpm) * 1000; // ms per beat
    // play an accented click on each beat
    intervalId = setInterval(()=> {
      playClick();
    }, interval);
  }

  function restartBeat(){
    startBeat();
  }

  function stopBeat(){
    if(intervalId) clearInterval(intervalId);
    if(audioCtx) { audioCtx.close(); audioCtx = null; }
  }

  function playClick(){
    if(!audioCtx) return;
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = 'square';
    o.frequency.value = 800;
    g.gain.value = 0.0001;
    o.connect(g);
    g.connect(audioCtx.destination);
    const now = audioCtx.currentTime;
    g.gain.cancelScheduledValues(now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.08, now + 0.001);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    o.start(now);
    o.stop(now + 0.15);
  }

  // if user navigates away or reloads, stop audio
  window.addEventListener('beforeunload', ()=> stopBeat());
});
