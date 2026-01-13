const Signup = () => {
  const handleSubmitting = (event) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    formElement.reset();
    console.log(formData.get("email"));
    console.log(formData.get("password"));
    console.log(formData.get("employmentState"));
  };
  return (
    <section>
      <h1>Signup</h1>
      <form id="form-two" onSubmit={handleSubmitting} method="post">
        <label htmlFor="email">Email&#8595; </label>
        <input id="email" type="email" name="email" placeholder="Email" />
        <br />

        <label htmlFor="password">Password&#8595;</label>
        <input
          id="password"
          type="password"
          name="password"
          placeholder="P***wor*"
        />
        <br />

        <label htmlFor="description">Description&#8595;</label>
        <textarea name="description" id="description"></textarea>
        <br />

        <fieldset>
          <legend>employment Status</legend>

          <label>
            <input
              type="radio"
              name="employmentState"
              value="unemployed"
              defaultChecked={true}
            />
            unemployed{" "}
          </label>

          <label>
            <input type="radio" name="employmentState" value="part-time" />
            part-time{" "}
          </label>

          <label>
            <input type="radio" name="employmentState" value="full-time" />
            full-time{" "}
          </label>
        </fieldset>
        <button type="submit">Submit</button>
      </form>
    </section>
  );
};

export default Signup;
