export default function InputError({ message, className = "", ...props }) {
    return message ? (
        <p
            {...props}
            className={"mt-2 text-xs font-medium text-rose-500 " + className}
        >
            {message}
        </p>
    ) : null;
}
