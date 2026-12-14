import { EnquiryField } from "@/components/shop/EnquiryField";
import {
  FINISHES,
  MAX_MESSAGE,
  validateField,
  type EnquiryErrors,
  type EnquiryOptions,
  type EnquiryValues,
  type FieldKey,
} from "@/components/shop/enquiry";

type EnquiryFieldsProps = {
  values: EnquiryValues;
  errors: EnquiryErrors;
  options: EnquiryOptions;
  sending: boolean;
  onChange: (key: FieldKey, value: string) => void;
  onBlur: (key: FieldKey) => void;
};

const control = "field-control";

/**
 * The enquiry form's fields, two to a row where the mat is wide enough (container query, 460 px of inner
 * width) and one to a row where it is not. Pieces that offer a finish or a length show those fields too.
 */
export function EnquiryFields({ values, errors, options, sending, onChange, onBlur }: EnquiryFieldsProps) {
  const count = values.message.length;
  return (
    <div className="grid gap-x-4 gap-y-5 @[460px]:grid-cols-2">
      <EnquiryField id="enq-name" label="Your name" error={errors.name}>
        {(a) => (
          <input
            {...a}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="First and last name"
            value={values.name}
            readOnly={sending}
            onChange={(e) => onChange("name", e.target.value)}
            onBlur={() => onBlur("name")}
            className={control}
          />
        )}
      </EnquiryField>

      <EnquiryField
        id="enq-email"
        label="Email address"
        hint="We reply here."
        error={errors.email}
        valid={!errors.email && values.email.length > 0 && !validateField("email", values, options)}
      >
        {(a) => (
          <input
            {...a}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="name@example.com"
            value={values.email}
            readOnly={sending}
            onChange={(e) => onChange("email", e.target.value)}
            onBlur={() => onBlur("email")}
            className={`${control} pr-11`}
          />
        )}
      </EnquiryField>

      <EnquiryField
        id="enq-phone"
        label="Phone (optional)"
        hint="Only if you would rather talk it through."
        error={errors.phone}
      >
        {(a) => (
          <input
            {...a}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            readOnly={sending}
            onChange={(e) => onChange("phone", e.target.value)}
            onBlur={() => onBlur("phone")}
            className={control}
          />
        )}
      </EnquiryField>

      <EnquiryField
        id="enq-place"
        label="Delivery town or postcode"
        hint="So we can quote delivery."
        error={errors.place}
      >
        {(a) => (
          <input
            {...a}
            name="place"
            type="text"
            autoComplete="postal-code"
            value={values.place}
            readOnly={sending}
            onChange={(e) => onChange("place", e.target.value)}
            onBlur={() => onBlur("place")}
            className={control}
          />
        )}
      </EnquiryField>

      <EnquiryField id="enq-quantity" label="How many?" hint={options.quantityHint} error={errors.quantity}>
        {(a) => (
          <input
            {...a}
            name="quantity"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            value={values.quantity}
            readOnly={sending}
            onChange={(e) => onChange("quantity", e.target.value)}
            onBlur={() => onBlur("quantity")}
            className={control}
          />
        )}
      </EnquiryField>

      {options.finish && (
        <EnquiryField id="enq-finish" label="Finish" error={errors.finish} select>
          {(a) => (
            <select
              {...a}
              name="finish"
              value={values.finish}
              disabled={sending}
              onChange={(e) => onChange("finish", e.target.value)}
              onBlur={() => onBlur("finish")}
              className={`${control} field-select`}
            >
              {FINISHES.map((finish) => (
                <option key={finish} value={finish}>
                  {finish}
                </option>
              ))}
            </select>
          )}
        </EnquiryField>
      )}

      {options.length && (
        <EnquiryField
          id="enq-length"
          label="Length"
          hint={options.length.kind === "text" ? options.length.hint : undefined}
          error={errors.length}
          select={options.length.kind === "select"}
          className="@[460px]:col-span-2"
        >
          {(a) =>
            options.length?.kind === "select" ? (
              <select
                {...a}
                name="length"
                value={values.length}
                disabled={sending}
                onChange={(e) => onChange("length", e.target.value)}
                className={`${control} field-select`}
              >
                {options.length.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : (
              <input
                {...a}
                name="length"
                type="text"
                autoComplete="off"
                value={values.length}
                readOnly={sending}
                onChange={(e) => onChange("length", e.target.value)}
                className={control}
              />
            )
          }
        </EnquiryField>
      )}

      <EnquiryField
        id="enq-message"
        label="Anything we should know? (optional)"
        error={errors.message}
        className="@[460px]:col-span-2"
      >
        {(a) => (
          <>
            <textarea
              {...a}
              name="message"
              rows={5}
              placeholder="The room, the wall, the date you have in mind."
              value={values.message}
              readOnly={sending}
              onChange={(e) => onChange("message", e.target.value)}
              onBlur={() => onBlur("message")}
              className={control}
            />
            <p
              aria-hidden="true"
              className={`type-spec mt-1 text-right ${count > MAX_MESSAGE ? "text-error" : "text-muted"}`}
            >
              {count.toLocaleString("en-CA")} of 1,000
            </p>
          </>
        )}
      </EnquiryField>
    </div>
  );
}
