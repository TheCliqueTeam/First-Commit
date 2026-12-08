export default function DevlogPageTitle(){
    return(
        <div className="devlog-page-title">
            <p className="devlog-page-title-terminal">
                <span className="devlog-page-title-dot" aria-hidden="true"></span>
                $ ls ./devlogs -all
            </p>
            <h1 className="devlog-page-title-heading">Devlogs</h1>
            <p className="devlog-page-title-description">Technical decisions, fix bugs and lessons shipped bt The Clique. </p>
        </div>

    )
}