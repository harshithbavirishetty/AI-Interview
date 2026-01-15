import { useState } from 'react';

const FileUpload = ({ onUpload }) => {
    const [dragActive, setDragActive] = useState(false);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            onUpload(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            onUpload(e.target.files[0]);
        }
    };

    return (
        <div className="glass-card">
            <h2>Upload Resume</h2>
            <p>Upload your resume (PDF) to start the assessment.</p>

            <form
                className={`input-zone ${dragActive ? "drag-active" : ""}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                <input
                    type="file"
                    id="file-upload"
                    multiple={false}
                    accept=".pdf"
                    onChange={handleChange}
                    style={{ display: 'none' }}
                />
                <label htmlFor="file-upload" style={{ cursor: 'pointer' }}>
                    <div>
                        <p>Drag and drop your file here or</p>
                        <button className="btn-primary" type="button" onClick={() => document.getElementById('file-upload').click()}>
                            Browse File
                        </button>
                    </div>
                </label>
            </form>
        </div>
    );
};

export default FileUpload;
