import { useContext } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import FormField from './FormField';
import TextInput from './TextInput';
import Select from './Select';
import DateRangePicker from './DateRangePicker';

/**
 * Renders filter fields from a config (e.g. from the API). `label`, `placeholder` and option labels are locale keys.
 *   fields    [{ name, type: 'text' | 'select' | 'dateRange', label, placeholder, options: [{ label, value }], multiple, value }]
 *             `value`: text -> string, select -> array (always), dateRange -> { from, to }
 *   onChange  receives the whole fields array with the changed field's `value` updated
 */
const FilterFields = ({ fields, onChange }) => {
  const { t } = useContext(LanguageContext);
  const updateValue = (name, value) =>
    onChange(fields.map((field) => (field.name === name ? { ...field, value } : field)));

  const renderField = ({ name, type, label, placeholder, options = [], multiple = false, value }) => {
    const translatedLabel = t(label);
    const translatedPlaceholder = placeholder && t(placeholder);

    if (type === 'dateRange') {
      return (
        <DateRangePicker
          label={translatedLabel}
          placeholder={translatedPlaceholder}
          value={value}
          onChange={(range) => updateValue(name, range)}
          className="w-full"
        />
      );
    }

    if (type === 'select') {
      const selectedValues = value ?? [];
      return (
        <FormField label={translatedLabel}>
          <Select
            value={multiple ? selectedValues : (selectedValues[0] ?? null)}
            options={options.map((option) => ({ label: t(option.label), value: option.value }))}
            onChange={(selection) => updateValue(name, multiple ? selection : [selection].filter(Boolean))}
            placeholder={translatedPlaceholder}
            isMultiSelectAllowed={multiple}
            className="w-full"
          />
        </FormField>
      );
    }

    return (
      <FormField label={translatedLabel}>
        <TextInput
          value={value ?? ''}
          onChange={(event) => updateValue(name, event.target.value)}
          placeholder={translatedPlaceholder}
          className="w-full"
        />
      </FormField>
    );
  };

  return (
    <div className="flex flex-col gap-4">
      {fields.map((field) => (
        <div key={field.name}>{renderField(field)}</div>
      ))}
    </div>
  );
};

export default FilterFields;
