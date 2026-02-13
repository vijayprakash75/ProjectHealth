export default function Header({ title, subtitle }) {
    return (
        <div style={{ marginBottom: "20px" }}>
            <div className="header-title">{title}</div>
            {subtitle && (
            <div className="header-subtitle">{subtitle}</div>
            )}
        </div>
    );
}
