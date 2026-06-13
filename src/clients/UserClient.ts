import axios from "axios";
import { config } from "../config/config";

const api = axios.create({
  baseURL: config.baseUrl,
  headers: {
    "x-api-key": config.apiKey
  }
});

export class UserClient {

  createUser(payload: object) {
    return api.post("/users", payload);
  }

  getUsers(page: number) {
    return api.get(`/users?page=${page}`);
  }

  getUser(id: number) {
  return api.get(`/users/${id}`);
  }

  updateUser(id: number, payload: object) {
    return api.put(`/users/${id}`, payload);
  }

  deleteUser(id: number) {
    return api.delete(`/users/${id}`);
  }
}