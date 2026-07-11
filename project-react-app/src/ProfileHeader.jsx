function ProfileHeader({ name, role, isDark, onToggle }) {
    return(
        <>
        <div className="card-top">
            <h1>Suzaina</h1>
            <button className="toggle-btn" onClick={onToggle}>
                {isDark ? '☀️ Light' : '🌙 Dark'}
                </button>
        </div>
        <h3>Aspiring Developer</h3>
        </>
    )
}