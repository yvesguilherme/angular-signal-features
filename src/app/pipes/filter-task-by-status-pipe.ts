import { Pipe, PipeTransform, Signal, computed } from '@angular/core';

import { ITask } from '../components/task-board/task-board';

@Pipe({
  name: 'filterTaskByStatus',
})
export class FilterTaskByStatusPipe implements PipeTransform {

  transform(value: ITask[], status: ITask['status']): ITask[] {
    if (!value || !status) {
      return value;
    }

    return value.filter((task: ITask) => task.status === status);
  }

}
