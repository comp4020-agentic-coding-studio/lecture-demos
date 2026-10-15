import { EventEmitter } from "node:events";

// Publish and subscribe, in memory: the app runs on one Fly machine, so every
// open tab's event stream is in this one process. A change in any room is
// also announced on "all", which the front page's feed listens to.
const topics = new EventEmitter();
topics.setMaxListeners(0);

export function publish(roomId: number) {
  topics.emit(`room:${roomId}`);
  topics.emit("all");
}

export function subscribe(roomId: number | "all", listener: () => void): () => void {
  const topic = roomId === "all" ? "all" : `room:${roomId}`;
  topics.on(topic, listener);
  return () => topics.off(topic, listener);
}
