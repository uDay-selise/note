import { Plus } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";
import { useT } from "../../lib/i18n/LocalizationProvider";
import { useTasksQuery, useTaskMutations } from "./useTasks";
import { TaskRow } from "./TaskRow";

const MAX_TITLE = 200;

export function HomePage() {
  const { t } = useT();
  const tasks = useTasksQuery();
  const { create } = useTaskMutations();
  const [title, setTitle] = useState("");
  const [formError, setFormError] = useState<string | undefined>();

  const openTasks = (tasks.data ?? []).filter((task) => !task.done);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setFormError(t("home.errorTitle"));
      return;
    }
    setFormError(undefined);
    try {
      await create.mutateAsync({ title: trimmed.slice(0, MAX_TITLE), done: false });
      setTitle("");
    } catch (caught) {
      console.error("Could not save the task", caught);
      setFormError(t("home.saveFailed"));
    }
  }

  return (
    <div className="home">
      <header className="home-head">
        <h1 className="ds-h1">{t("home.title")}</h1>
        <p className="ds-muted">{t("home.subtitle")}</p>
      </header>

      <form className="add-box" onSubmit={handleSubmit} noValidate>
        <input
          className="ds-input ds-input-lg add-input"
          type="text"
          value={title}
          maxLength={MAX_TITLE}
          placeholder={t("home.addPlaceholder")}
          aria-label={t("home.addPlaceholder")}
          aria-invalid={Boolean(formError)}
          onChange={(event) => {
            setTitle(event.target.value);
            if (formError) setFormError(undefined);
          }}
        />
        <button className="ds-btn ds-btn-lg" type="submit" disabled={create.isPending}>
          <Plus /> {t("home.addButton")}
        </button>
      </form>
      {formError ? <p className="form-error" role="alert">{formError}</p> : null}

      <section className="task-list-wrap">
        {tasks.isLoading ? (
          <p className="ds-muted list-note">{t("common.loading")}</p>
        ) : tasks.isError ? (
          <div className="list-note list-error">
            <p>{t("home.loadFailed")}</p>
            <button className="ds-btn ds-btn-sm" type="button" onClick={() => tasks.refetch()}>{t("common.retry")}</button>
          </div>
        ) : openTasks.length === 0 ? (
          <p className="empty-note">{t("home.empty")}</p>
        ) : (
          <ul className="task-list">
            {openTasks.map((task) => (
              <TaskRow key={task.ItemId} task={task} />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
