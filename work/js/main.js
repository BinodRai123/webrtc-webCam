'use strict';

//Enabling the video fro streaming
const mediaStreamConstraints = {
    video: true
}

//video element where video will be placed
const localVideo = document.querySelector("video");

//local stream that will be produced on the video
let localStream;

//Handles sucess by adding the mediaStream to the video element
function gotLocalMediaStream(mediaStream){
    localStream = mediaStream;
    localVideo.srcObject = mediaStream;
}

//Handle error by logging error in the console with error message
function handleLocalMediaStreamError(error){
    console.error('navigator .getUserMedia error: ', error);
}

//Initialize media stream
navigator.mediaDevices.getUserMedia(mediaStreamConstraints)
.then(gotLocalMediaStream).catch(handleLocalMediaStreamError);