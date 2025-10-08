import React, { useState } from 'react';
import UploadForm from './components/UploadForm';
import SequenceTable from './components/SequenceTable';
import { getSample } from './api';


export default function App(){
const [sequence, setSequence] = useState([]);


return (
<div className="p-6 max-w-4xl mx-auto">
<h1 className="text-2xl font-bold mb-4">Bus Boarding Sequence — Demo</h1>
<UploadForm onSequence={setSequence} />
<div className="mt-4">
<button className="px-3 py-1 bg-gray-200 rounded" onClick={async ()=>{
const r = await getSample(); setSequence(r.data.sequence);
}}>Load Sample</button>
</div>
<SequenceTable sequence={sequence} />
</div>
);
}