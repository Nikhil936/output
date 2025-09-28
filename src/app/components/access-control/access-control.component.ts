import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule, NgForm } from '@angular/forms';


interface AccessControlItem {
  caseCategory: string;
  caseSubCategory: string;
  fieldName: string;
  accessType: string;
  maskingPattern: string;
  actions: string;
}

@Component({
  selector: 'app-access-control',
  standalone: true,
  imports: [FormsModule, MatIconModule, CommonModule],
  templateUrl: './access-control.component.html',
  styleUrl: './access-control.component.css'
})
export class AccessControlComponent {

  searchCriteria = {
    role : '',
    accessControlType : '',
    caseCategory: [] as String[],
    caseSubCategory : [] as String[],
  };
  showTable = false;
  formSubmitted = false;


  accessControlData: AccessControlItem[] = [
    {
      caseCategory: 'NRI',
      caseSubCategory: 'Address Update',
      fieldName: 'Address',
      accessType: 'No Access',
      maskingPattern: 'XXXX-XXXX-XXXX-XXXX',
      actions: '',
    },
    {
      caseCategory: 'NRI',
      caseSubCategory: 'Address Update',
      fieldName: 'Aadhaar Number',
      accessType: 'No Access',
      maskingPattern: 'XXXX-XXXX-XXXX',
      actions: '',
    },
    {
      caseCategory: 'NRI',
      caseSubCategory: 'Address Update',
      fieldName: 'Account Number',
      accessType: 'No Access',
      maskingPattern: 'XXXX-XXXX-XXXX-XXXX',
      actions: '',
    },
    {
      caseCategory: 'NRI',
      caseSubCategory: 'Address Update',
      fieldName: 'Account Party',
      accessType: 'No Access',
      maskingPattern: 'XX-XXXX-XXXX',
      actions: '',
    },
    {
      caseCategory: 'Corporate',
      caseSubCategory: 'Stop Check',
      fieldName: 'Name',
      accessType: 'No Access',
      maskingPattern: 'XXXX-XXXX-XXXX',
      actions: '',
    },
    {
      caseCategory: 'Corporate',
      caseSubCategory: 'Stop Check',
      fieldName: 'Mobile',
      accessType: 'No Access',
      maskingPattern: 'XX-XX-XXXX',
      actions: '',
    },
    {
      caseCategory: 'Corporate',
      caseSubCategory: 'Stop Check',
      fieldName: 'Aadhaar Number',
      accessType: 'No Access',
      maskingPattern: 'XX-XXXX-XXXX',
      actions: '',
    },
    {
      caseCategory: 'Corporate',
      caseSubCategory: 'Stop Check',
      fieldName: 'Phone Number',
      accessType: 'No Access',
      maskingPattern: 'XX-XXXX-XXXX-XXXX',
      actions: '',
    },
  ];


  removeItem(item: any, list:String[]){
    const index = list.indexOf(item);
    if(index > -1) {
      list.splice(index, 1);
    }
  }

  addItem(event: any, list: String[]) {
    const value = event.target.value?.trim();
    if(value && !list.includes(value)){
      list.push(value);
    }
    event.target.value = '';
  }

  search(formRef: NgForm) {
    this.formSubmitted = true;

    if (formRef.invalid) {
      return;
    }
    const hasFieldLevel =
      this.searchCriteria.accessControlType === 'Field Level';
    const hasNRIAndCorporate =
      this.searchCriteria.caseCategory.includes('NRI') &&
      this.searchCriteria.caseCategory.includes('Corporate');
    const hasAddressAndStop =
      this.searchCriteria.caseSubCategory.includes('Address Update') &&
      this.searchCriteria.caseSubCategory.includes('Stop Check');

    this.showTable = hasFieldLevel && hasNRIAndCorporate && hasAddressAndStop;
  }

  clearAll() {
    this.searchCriteria = {
      role: '',
      accessControlType: '',
      caseCategory: [],
      caseSubCategory: [],
    };
    this.showTable = false;
    this.formSubmitted = false;
  }
}



