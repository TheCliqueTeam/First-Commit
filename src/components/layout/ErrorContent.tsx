export default function ErrorContent() {
    return (
        <div className="error-content">
            <h2 className="error-title">Error <span className="error-code">404</span> — <br />Commit not found</h2>
            <p className="error-description">This route doesn't exist in our repository.
                It may have been rebased, moved, or never committed.</p>
        </div>
    )
}