import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

export default forwardRef(function TextInput(
    { type = "text", className = "", isFocused = false, ...props },
    ref,
) {
    const localRef = useRef(null);

    useImperativeHandle(ref, () => ({
        focus: () => localRef.current?.focus(),
    }));

    useEffect(() => {
        if (isFocused) {
            localRef.current?.focus();
        }
    }, [isFocused]);

    return (
        <input
            {...props}
            type={type}
            className={
                "bg-gray-900/50 border-gray-700 text-gray-100 rounded-xl shadow-inner focus:border-cyan-500 focus:ring-cyan-500/20 focus:ring-4 transition-all placeholder-gray-600 " +
                className
            }
            ref={localRef}
        />
    );
});
