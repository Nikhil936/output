## Access Control Component 

## overview

This angular component provides a user interface for managing role based access Control at the field and record level.
It allows admin to search for access configurations bsed on role, access type and case category and case sub category.

## Features

- Responsive header
- Sidebar navigation 
- dynamic search form with validation 
- multi select dropdown for category and sub category
- clear and search functionalities
- error message and required fields 

## Technoloies used 

- Angular 
- Anguar FormsModule
- Angular MatIcons,
- Typescript
- HTML
- CSS

## Usage

- The search form requires all two fields: Role Access Type and case category.
- The table only appears when :
    when access control type is "Field Level"
    case category includes both "NRI" and "Corporate"
    case sub category includes both "Address Update and Stop Check".
- Dropdown options support multi-selection with removal options. 