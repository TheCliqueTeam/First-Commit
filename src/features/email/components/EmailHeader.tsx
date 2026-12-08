export default function EmailHeader() {
  return (
    <header className="email-page__intro">
      <p className="email-page__command">
        <span aria-hidden="true">$ </span>git commit -m "open a conversation"
      </p>
      <h1 className="email-page__title" id="email-page-title">
        Have <span>something</span> in mind?
      </h1>
      <p className="email-page__description">
        Have an idea to share, feedback to give, or an opportunity to discuss?
        Whether it's a collaboration, a project, or a chance to work with one of
        us, we'd love to hear from you.
      </p>
    </header>
  );
}
