const projects = [
    {
      'project_id': 1,
      'project_name': 'Project 1',
      'project_description': 'This is project 1',
      'status': 'In Progress',
      'hours_consumed': 10,
      'start_date': '2023-01-01',
      'end_date': '2023-01-31',
      'tasks': [
          { task_name: 1, 
            task_description: 'Task 1', 
            status: 'Completed', 
            hours_consumed: 5, 
            user_assigned: 'User 1',
            start_date: '2023-01-01',
            end_date: '2023-01-15'
          },
          { task_name: 2, 
            task_description: 'Task 2', 
            status: 'In Progress', 
            hours_consumed: 3, 
            user_assigned: 'User 2', 
            start_date: '2023-01-16', 
            end_date: '2023-01-31' 
          },
          { task_name: 3, 
            task_description: 'Task 3', 
            status: 'Not Started', 
            hours_consumed: 0, 
            user_assigned: 'User 3', 
            start_date: '2023-02-01', 
            end_date: '2023-02-15' 
          }
      ]  
    },
    {
      'project_id': 2,
      'project_name': 'Project 2',
      'project_description': 'This is project 2',
      'status': 'Completed',
      'hours_consumed': 20,
      'start_date': '2023-02-01',
      'end_date': '2023-02-28',
      'tasks': [
          { task_name: 1, 
            task_description: 'Task 1',
            status: 'Completed',
            hours_consumed: 10,
            user_assigned: 'User 1',
            start_date: '2023-02-01',
            end_date: '2023-02-15'
          },
          { task_name: 2,
            task_description: 'Task 2',
            status: 'Completed',
            hours_consumed: 5,
            user_assigned: 'User 2',
            start_date: '2023-02-16',
            end_date: '2023-02-28'
          },
          { task_name: 3,
            task_description: 'Task 3',
            status: 'Completed',
            hours_consumed: 5,
            user_assigned: 'User 3',
            start_date: '2023-03-01',
            end_date: '2023-03-15'
          }
      ]
    },
    {
      'project_id': 3,
      'project_name': 'Project 3',
      'project_description': 'This is project 3',
      'status': 'Not Started',
      'hours_consumed': 0,
      'start_date': '2023-03-01',
      'end_date': '2023-03-31',
      'tasks': [
          { task_name: 1,
            task_description: 'Task 1',
            status: 'Not Started',
            hours_consumed: 0,
            user_assigned: 'User 1',
            start_date: '2023-03-01',
            end_date: '2023-03-15'
          }
      ]
    }
  ]
  
  
  export default projects