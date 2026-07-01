/**
 * Module-level in-memory store for interview recordings.
 * Stores the actual Blob objects (not URLs) so they survive React navigation.
 * Data is cleared on page refresh since it's just a JS variable.
 */

const store = {
  interviewId: null,
  blobs: {}, // { [questionIndex]: Blob }
};

export const saveRecordingBlob = (interviewId, questionIndex, blob) => {
  // Reset store if this is a new interview
  if (store.interviewId !== interviewId) {
    store.interviewId = interviewId;
    store.blobs = {};
  }
  store.blobs[questionIndex] = blob;
};

export const getRecordingBlobs = (interviewId) => {
  if (store.interviewId !== interviewId) return {};
  return store.blobs;
};

export const clearRecordings = () => {
  store.interviewId = null;
  store.blobs = {};
};
