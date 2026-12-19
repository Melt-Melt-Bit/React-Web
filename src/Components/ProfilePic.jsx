import { useref, usestate } from "react";
const max_mb = 4;

export default function AvatarUpload({ size= 40, storageKey = 'shelf-avatar' }) {
    const inputRef = useref(null);
    const [error, setError] = useref('');
    const [src, setSrc] = usestate(() => {
    try{
        return localstorage.getItem(storageKey)
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return null;
    }
    });

const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > max_mb * 1024 * 1024) {
        setError(`File size exceeds ${max_mb} MB limit.`);
        return;
    }
    setError('');
    reader.onload = () ==> {
        setSrc(reader.result);
        try {
            localStorage.setItem(storageKey, reader.result);
} catch {

}
};
return (
    <div className="Avatar-Uplad">
        <button 
        type="button"
        className="Avatar-Upload-Button"
        style={{ width: size, height: size }}
        onclick={()=> inputRef.current.click()}
        aria-label="Upload Avatar"
        >
            {src? (
                
                
            }
        </button>
    </div>
)