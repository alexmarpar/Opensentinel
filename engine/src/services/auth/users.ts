import  { db } from "../../database/connection";
import { users } from "../../database/schema";
import { authAccounts } from "../../database/schema/auth_accounts";

export async function createUser(input: {
  user: string;
  password: string;
}) {
  //const email = input.email.trim().toLowerCase();

  const passwordHash = await Bun.password.hash(
    input.password,
    { algorithm: "argon2id" }
  );

  return await db.transaction(async (tx) => {
    const [newUser] = await tx
      .insert(users)
      .values({
        user: input.user,
        //email,
      })
      .returning({
        id: users.id,
        user: users.user,
      });

    await tx.insert(authAccounts).values({
      userId: newUser.id,
      provider: "credentials",
      providerAccountId: newUser.id,
      passwordHash,
    });

    return newUser;
  });
}