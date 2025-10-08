import React, { useState } from 'react';
import { uploadFile } from '../api';


export default function UploadForm({ onSequence }) {
const [file, setFile] = useState(null);
const [loading, setLoading] = useState(false);


const submit = async (e) => {
e.preventDefault();
if (!file) return alert('Choose a CSV file');
setLoading(true);
try {
const res = await uploadFile(file);
onSequence(res.data.sequence);
} catch (err) {
console.error(err); alert('Upload failed');
} finally { setLoading(false); }
};


return (
<form onSubmit={submit} className="p-4 border rounded">
<input type="file" accept=".csv" onChange={e => setFile(e.target.files[0])} />
<button type="submit" disabled={loading} className="ml-2 px-3 py-1 bg-blue-600 text-white rounded">Upload</button>
</form>
);
}