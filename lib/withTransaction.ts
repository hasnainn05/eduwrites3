import mongoose from "mongoose";

/**
 * Run `fn` inside a MongoDB transaction when the deployment supports it
 * (replica set / Atlas), and fall back to running it without a session on
 * standalone servers that reject transactions. Either way the caller gets
 * all-or-nothing semantics where the platform allows, and still works locally.
 */
export async function withTransaction<T>(
  fn: (session: mongoose.ClientSession | null) => Promise<T>
): Promise<T> {
  let session: mongoose.ClientSession | null = null;
  try {
    session = await mongoose.startSession();
    session.startTransaction();
    const result = await fn(session);
    await session.commitTransaction();
    return result;
  } catch (err: unknown) {
    if (session) {
      try {
        await session.abortTransaction();
      } catch {
        /* ignore */
      }
    }
    const message = err instanceof Error ? err.message : String(err);
    const unsupported =
      /Transaction numbers|replica set|not supported|Transactions are not/i.test(message);
    if (unsupported) {
      // Standalone server: run without a transaction.
      return fn(null);
    }
    throw err;
  } finally {
    if (session) await session.endSession();
  }
}
