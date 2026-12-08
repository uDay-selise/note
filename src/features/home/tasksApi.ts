import { blocksClient } from "../../lib/blocks/client";

export type Task = {
  ItemId?: string;
  title?: string;
  dueDate?: string | null;
  notes?: string | null;
  done?: boolean;
  finishedOn?: string | null;
  CreatedDate?: string;
  CreatedBy?: string;
};

export type TaskInput = {
  title: string;
  done: boolean;
};

const tasks = blocksClient.data.collection<Task>("Task", {
  fields: ["title", "dueDate", "notes", "done", "finishedOn", "CreatedDate"]
});

type GatewayEnvelope = {
  data?: Record<string, unknown>;
  errors?: unknown;
};

// A data call can answer 200 and still refuse: the gateway puts the reason in
// `errors` and the item comes back null. Never treat that as saved.
function assertNoErrors(envelope: GatewayEnvelope): void {
  const errors = envelope?.errors;
  if (errors && (!Array.isArray(errors) || errors.length > 0)) {
    const reason = Array.isArray(errors) ? errors.map((entry) => (entry as { message?: string })?.message ?? "refused").join(", ") : "refused";
    throw new Error(`The save was refused: ${reason}`);
  }
}

export async function listTasks(): Promise<Task[]> {
  const response = (await tasks.list({
    pageNo: 1,
    pageSize: 500,
    sort: { CreatedDate: -1 }
  })) as GatewayEnvelope;

  assertNoErrors(response);
  const page = response?.data?.getTasks as { items?: Task[]; totalCount?: number } | undefined;
  return Array.isArray(page?.items) ? page!.items : [];
}

export async function createTask(input: TaskInput): Promise<void> {
  const response = (await tasks.create(input)) as GatewayEnvelope & {
    data?: { insertTask?: { acknowledged?: boolean; itemId?: string | null; message?: string | null } };
  };

  assertNoErrors(response);
  const result = response?.data?.insertTask;
  if (!result?.acknowledged || !result?.itemId) {
    throw new Error(result?.message ?? "The save was refused.");
  }
}

export async function setTaskDone(task: Task, done: boolean): Promise<void> {
  const itemId = task.ItemId;
  if (!itemId) throw new Error("The task id is missing.");

  const response = (await tasks.update(itemId, {
    done,
    finishedOn: done ? new Date().toISOString() : null
  })) as GatewayEnvelope & {
    data?: { updateTask?: { acknowledged?: boolean; totalImpactedData?: number; message?: string | null } };
  };

  assertNoErrors(response);
  const result = response?.data?.updateTask;
  if (!result?.acknowledged || !result?.totalImpactedData) {
    throw new Error(result?.message ?? "The save was refused.");
  }
}
