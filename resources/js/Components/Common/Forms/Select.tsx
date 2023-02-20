import { PropsWithChildren } from "react";

function Item(
  props: PropsWithChildren<React.OptionHTMLAttributes<HTMLOptionElement>>
) {
  return <option value={props.value}>{props.children}</option>;
}

function Select({
  labelText,
  inline = false,
  errors,
  placeholder,
  ...props
}: PropsWithChildren<
  FormFieldProps & React.SelectHTMLAttributes<HTMLSelectElement>
>) {
  return (
    <div className={inline ? "flex items-center gap-2" : undefined}>
      {labelText && (
        <label
          htmlFor={props.id}
          className="block text-sm font-medium text-gray-900 dark:text-white mb-2"
        >
          {labelText}
        </label>
      )}
      <select
        {...props}
        name={props.id}
        id={props.id}
        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
      >
        {props.children}
      </select>
    </div>
  );
}

Select.Item = Item;

export default Select;
