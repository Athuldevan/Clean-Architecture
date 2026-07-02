interface ITask {
  id?: string | any;
  title: string;
  completed: boolean;
}
export default class Task implements ITask {
  id?: string | any;
  title: string;
  completed: boolean;
  constructor(title: string, completed: boolean = false, id?: string) {
    this.id = id;
    this.title = title;
    this.completed = completed;
  }
}
