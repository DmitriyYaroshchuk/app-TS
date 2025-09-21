import type {JSX} from "react";
import cx from 'classnames';
import type {TypeButtonProps} from "../../../enigne/helpers/types.ts";

function Button(props : TypeButtonProps) : JSX.Element {
    const { text, type = "button", baseClass= 'button', cssClass, onClick } = props;
    const customClass = cx(baseClass, {
        ...(cssClass && { [cssClass]: true })
    })
    return <button className={customClass} type={type} onClick={onClick}>{text}</button>
}
export default Button;