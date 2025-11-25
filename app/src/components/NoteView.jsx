import React from 'react';
import ReactMarkdown from 'react-markdown';

const NoteView = ({ content }) => {
    return (
        <div className="h-full overflow-y-auto p-8 note-content">
            <div className="prose prose-slate dark:prose-invert max-w-none">
                <ReactMarkdown>{content}</ReactMarkdown>
            </div>
        </div>
    );
};

export default NoteView;
