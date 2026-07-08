import { ApplicationFunction } from "probot";

const app: ApplicationFunction = (app, { getRouter }) => {
  
  // Trigger: Wenn ein neues Issue geöffnet wird
  app.on("issues.opened", async (context) => {
    const { payload } = context;
    const issue = payload.issue;

    const commentBody = `**A.R.I.E.N** hat Ihr Issue registriert.\n\nVielen Dank für die Meldung! Dieses Issue wird in Kürze von einem Teammitglied bearbeitet.`;

    try {
      await context.octokit.issues.createComment({
        owner: context.repo().owner,
        repo: context.repo().repo,
        issue_number: issue.number,
        body: commentBody,
      });

      console.log(`✅ Kommentar auf Issue #${issue.number} gepostet.`);
    } catch (error) {
      console.error("Fehler beim Erstellen des Kommentars:", error);
    }
  });

};

export default app;