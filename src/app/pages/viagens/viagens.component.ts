import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';


// Angular Material
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ViagemService } from '../../core/services/viagem.service';

import { MatProgressBarModule } from '@angular/material/progress-bar';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-viagens',
  standalone: true, // 👈 ESSENCIAL
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatToolbarModule,
    MatFormFieldModule, 
    MatProgressBarModule,
  MatToolbarModule,
  RouterModule
  ],
  templateUrl: './viagens.component.html',
  styleUrls: ['./viagens.component.scss']
})
export class ViagensComponent implements OnInit {

  form!: FormGroup;
  relatorio: any;

  dashboard: any;

  constructor(private fb: FormBuilder, private service: ViagemService) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      veiculo: [null],
       dataSaida: ['', Validators.required],
      dataChegada: [''],
      origem: [''],
      destino: [''],
      kmPercorrida: ['']
    });

    this.carregarRelatorio();
    this.service.getDashboard().subscribe(res => {
    this.dashboard = res;
  });
  }

  salvar() {
    const payload = {
      ...this.form.value,
      veiculo: { id: this.form.value.veiculo }
    };

    this.service.salvar(payload).subscribe(() => {
      this.form.reset();
      this.carregarRelatorio();
    });
  }

  carregarRelatorio() {
    this.service.relatorios(1).subscribe(res => this.relatorio = res);
  }
}