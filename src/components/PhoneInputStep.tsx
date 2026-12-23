interface PhoneInputStepProps {
  phoneNumber: string;
  onPhoneNumberChange: (value: string) => void;
  onSubmit: () => void;
}

const PhoneInputStep: React.FC<PhoneInputStepProps> = ({
  phoneNumber,
  onPhoneNumberChange,
  onSubmit,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <label
          htmlFor="phoneNumber"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Phone Number
        </label>
        <input
          type="tel"
          id="phoneNumber"
          value={phoneNumber}
          onChange={(e) => onPhoneNumberChange(e.target.value)}
          placeholder="(555) 123-4567"
          className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-sky-700"
          required
        />
      </div>
      <button
        type="submit"
        className="w-full bg-minted-400 font-semibold text-sky-1000 py-3 px-4 rounded hover:bg-minted-450 text-lg"
      >
        Continue
      </button>
    </form>
  );
};

export default PhoneInputStep;
