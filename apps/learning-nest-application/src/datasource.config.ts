import { TypeOrmModuleOptions } from "@nestjs/typeorm";

export const TypeOrmDBSource: TypeOrmModuleOptions = {
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "b2e",
  password: "Nrcf@21",
  database: "learning_nestjs_db",
  synchronize: true,
  logging: true,
  autoLoadEntities: true,
  migrations: [],
};
