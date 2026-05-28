import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ViacepService } from '../../services/viacep.service';
import { CommonModule } from '@angular/common';
import { Usuario } from '../../models/usuario';

@Component({
  selector: 'app-usuario-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './usuario-form.html',
  styleUrl: './usuario-form.css',
})
export class UsuarioFormComponent {
  usuarios: Usuario[] = [];

  form!: FormGroup;

  constructor(private fb: FormBuilder, private viacepService: ViacepService) {
    this.form = this.fb.group({
      nome: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      cep: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
      logradouro: ['', Validators.required],
      bairro: ['', Validators.required],
      localidade: ['', Validators.required],
      uf: ['', Validators.required]
    });
  }

  buscarCep() {
    const cep = this.form.get('cep')?.value;
    if (cep) {
      this.viacepService.buscarCep(cep).subscribe({
        next: (data) => {
          this.form.patchValue({
            logradouro: data.logradouro,
            bairro: data.bairro,
            localidade: data.localidade,
            uf: data.uf
          })
        },
        error: (err) => console.error('CEP não encontrado', err)
      });
    }
  }

  salvarUsuario() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const usuario = this.form.value;
    this.usuarios.push(usuario);
    this.form.reset();
  }

  excluirUsuario(index: number) {
    this.usuarios.splice(index, 1);
  }
}
