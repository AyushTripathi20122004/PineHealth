export default function SectionHeading({ overline, title, body }) {
	return (
		<div className="section-heading">
			<span className="eyebrow">
				<span />
				{overline}
			</span>
			<h2 className="">{title}</h2>
			{body && <p>{body}</p>}
		</div>
	);
}
