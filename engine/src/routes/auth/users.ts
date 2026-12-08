import { Elysia, t } from "elysia";
import { createUser } from "../../services/auth/users";

export const usersRoutes = new Elysia({
  prefix: "/users",
})
.post(
  "/register",
  async ({ body, set }) => {
    try {
      const user = await createUser(body);

      set.status = 201;

      return {
        message: "User created successfully",
        data: user,
      };
    } catch (error) {
      console.error(error);

      set.status = 500;

      return {
        error: "Internal server error",
      };
    }
  },
  {
    body: t.Object({
      user: t.String({ minLength: 2, maxLength: 80 }),
      email: t.String({ format: "email" }),
      password: t.String({ minLength: 12, maxLength: 128 }),
    }),
  },
);