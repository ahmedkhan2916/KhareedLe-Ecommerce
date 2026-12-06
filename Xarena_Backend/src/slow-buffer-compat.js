import buffer from "node:buffer";

// Older JWT dependencies read SlowBuffer.prototype during module loading.
// Node 25 and later expose the allocator as Buffer.allocUnsafeSlow instead.
if (!buffer.SlowBuffer) {
  buffer.SlowBuffer = function SlowBuffer(size) {
    return buffer.Buffer.allocUnsafeSlow(size);
  };
}
