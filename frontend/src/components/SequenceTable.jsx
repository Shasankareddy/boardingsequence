import React from 'react';
export default function SequenceTable({ sequence }){
return (
<table className="min-w-full mt-4">
<thead><tr><th>Seq</th><th>Booking_ID</th></tr></thead>
<tbody>
{sequence?.map((id, idx) => (
<tr key={id}><td>{idx+1}</td><td>{id}</td></tr>
))}
</tbody>
</table>
);
}