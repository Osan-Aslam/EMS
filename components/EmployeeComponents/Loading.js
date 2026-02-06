import { useState } from "react";

function Loading({ loading }) {
  return (
    <>
      {loading && (
        <div className="rounded-lg border p-6 text-center text-muted">
          Loading employees...
        </div>
      )}
    </>
  );
}

export default Loading;
