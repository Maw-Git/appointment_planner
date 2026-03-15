import React from "react";

export const ContactForm = ({
  name,
  setName,
  phone,
  setPhone,
  email,
  setEmail,
  handleSubmit,
  isDuplicate
}) => {
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        placeholder="Name"
        onChange={({ target }) => setName(target.value)}
        required
      />
      {isDuplicate ? <p>Name already exists</p> : null}
      <input
        type="tel"
        value={phone}
        placeholder="123-456-7890"
        onChange={({ target }) => setPhone(target.value)}
        pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"
        required
      />
      <input
        type="email"
        value={email}
        placeholder="Email"
        onChange={({ target }) => setEmail(target.value)}
        required
      />
      <button type="submit" >Add Contact</button>
    </form>
  );
};
