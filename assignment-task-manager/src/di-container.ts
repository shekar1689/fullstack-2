import "reflect-metadata";
import { container } from "tsyringe";
import TaskService from "./services/TaskService";
import TaskRepository from "./repositories/TaskRepository";

container.register("TaskRepository", { useClass: TaskRepository });
container.register("TaskService", { useClass: TaskService });
