// Professional verification seal provided by Psychology Today.
//
// The vendor script wires itself up on DOMContentLoaded and styles the seal by
// walking to the script tag's previousElementSibling. Both requirements mean the
// markup has to reach the browser as server-rendered HTML, with the anchor
// immediately before the script — so it is emitted verbatim rather than as JSX.
const SEAL_MARKUP =
  '<a href="https://www.psychologytoday.com/profile/1761781" class="sx-verified-seal"></a>' +
  '<script type="text/javascript" src="https://member.psychologytoday.com/verified-seal.js"' +
  ' data-badge="11" data-id="1761781"' +
  ' data-code="aHR0cHM6Ly93d3cucHN5Y2hvbG9neXRvZGF5LmNvbS9hcGkvdmVyaWZpZWQtc2VhbC9zZWFscy8xMS9wcm9maWxlLzE3NjE3ODE/Y2FsbGJhY2s9c3hjYWxsYmFjaw=="><\/script>';

export function PsychologyTodayBadge({ className }: { className?: string }) {
  return (
    <div className={className} dangerouslySetInnerHTML={{ __html: SEAL_MARKUP }} />
  );
}
