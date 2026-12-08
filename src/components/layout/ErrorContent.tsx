type ErrorContentProps = {
    title: string;
    content: string;
}

export default function ErrorContent({title, content}: ErrorContentProps) {
    return (
        <div className="error-content">
            <h2 className="error-title">Error <span className="error-code">404</span> — <br />{title} not found</h2>
            <p className="error-description">{content}</p>
        </div>
    )
}