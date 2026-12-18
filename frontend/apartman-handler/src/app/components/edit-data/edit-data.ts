import { Component, signal } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user-service';
import { EditUserDto } from '../../DTO/userDto/edit-user-dto';
import { Router } from '@angular/router';


@Component({
  selector: 'app-edit-data',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './edit-data.html',
  styleUrl: './edit-data.scss',
})
export class EditData {
  editGroup = new FormGroup({
    userName: new FormControl(),
    email: new FormControl(),
    phone: new FormControl(),
    firstname: new FormControl(),
    lastName: new FormControl(),
  });

  user = signal<EditUserDto | undefined>(undefined);
  conflicted = signal<boolean>(false);
  succes  = signal<boolean>(false);

  constructor(
    private readonly userService: UserService,
    private readonly router: Router
  ){}

  ngOnInit(){
    this.show();
  }

  edit(){
    const payload: EditUserDto = Object.fromEntries(Object.entries(this.editGroup.controls)
      .filter(([, control]) => control.dirty && control.value !== '')
      .map(([key, control]) => [key, control.value])
    );

    if (!Object.keys(payload).length) return;

    this.userService.edit(payload).subscribe({
      next: () => {
        this.show();
        this.conflicted.set(false);
        this.succes.set(true);
        this.router.navigate(['our-story']);
      },
      error: (err) => {
        console.error(err);
        if (err.status === 409){
          this.conflicted.set(true);
          this.succes.set(false);
        }
      }
    });
  }

  show(){
    this.userService.getUser().subscribe({
      next: (user) => {
        this.user.set(user);
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}
