import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-uber-us',
  imports: [FormsModule ],
  templateUrl: './uber-us.html',
  styleUrl: './uber-us.scss',
})
export class UberUs {
  model = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  onSubmit() {
    if (!this.model.name || !this.model.email || !this.model.message) {
      // basic guard, though form validation should handle it
      return;
    }
    // ارسال داده‌ها به API یا نمایش موفقیت
    console.log('Sending message', this.model);
    // نمونه: اینجا می‌توانید سرویس خود را صدا بزنید
    alert('پیام شما ارسال شد!');
    // ریست فرم
    this.model = { name: '', email: '', subject: '', message: '' };
  }



}
