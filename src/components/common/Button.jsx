import { Button as ShadcnButton } from '@/components/ui/button';

/** App button built on the shadcn Button; accepts the same props (variant, size, onClick, ...). */
const Button = (props) => <ShadcnButton {...props} />;

export default Button;
