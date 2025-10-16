(()=>{
  const console_log = window.console.log;
  window.console.log = function(...args){
    console_log(...args);
    var textarea = document.getElementById('my_console');
    if(!textarea) return;
    args.forEach(arg=>textarea.value += `${JSON.stringify(arg)}\n`);
  }
})();

console.log('Supported constraints', navigator.mediaDevices.getSupportedConstraints())

const video = document.querySelector('#video')

function logStream(stream) {
  const videoTrack = stream.getVideoTracks()[0];
      console.log('Track constraints: ', videoTrack.getConstraints());
      console.log('Track capabilities:', videoTrack.getCapabilities());
      // Settings = current track configuration
      console.log('Track settings:', videoTrack.getSettings());
}

const btn = document.querySelector("#button");
btn.addEventListener('click', () => {
  
  const cursor = document.querySelector('#cursor');
  const videoConstraints = {};
  if(cursor.value !== 'default') {
      videoConstraints.cursor = cursor.value;
  }
  console.log('Provided video constraints', videoConstraints);
  
  navigator.mediaDevices.getDisplayMedia({video: videoConstraints})
    .then(stream => {
      video.srcObject = stream;
      logStream(stream);
  })
})

// const btn2 = document.querySelector("#button2");
// btn2.addEventListener('click', () => {
  
//   const cursor = document.querySelector('#cursor');
//   const videoConstraints = {
//     deviceId: { exact: "screen:0:0" }
//     // mandatory: {
//     //   chromeMediaSource: 'desktop',
//     //   chromeMediaSourceId: 'screen:0:0'
//     // }
//   };
//   if(cursor.value !== 'default') {
//       videoConstraints.cursor = cursor.value;
//   }
//   console.log('Provided video constraints', videoConstraints);
  
//   navigator.mediaDevices.getUserMedia({video: videoConstraints})
//     .then(stream => {
//       video.srcObject = stream;
//       logStream(stream);
//   })
  
// })

const btn3 = document.querySelector("#button3");
btn3.addEventListener('click', () => {
  const videoTrack = video.srcObject.getVideoTracks()[0];
  videoTrack.applyConstraints({
    cursor: 'never',
  });
  console.log('New settings:', videoTrack.getSettings());
})

const btn4 = document.querySelector("#button4");
btn4.addEventListener('click', () => {
  const videoTrack = video.srcObject.getVideoTracks()[0];
  videoTrack.applyConstraints({
    frameRate: 2,
    cursor: 'never',
  });
  console.log('New settings:', videoTrack.getSettings());
})