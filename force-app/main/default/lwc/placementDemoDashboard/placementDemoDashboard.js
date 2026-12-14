import { LightningElement } from 'lwc';

import getDemoStudents from
    '@salesforce/apex/PlacementDemoController.getDemoStudents';

import getDemoApplications from
    '@salesforce/apex/PlacementDemoController.getDemoApplications';

export default class PlacementDemoDashboard extends LightningElement {

    students = [];
    applications = [];

    selectedStudentId = '';
    selectedStudent = null;

    searchKey = '';
    applicationStatus = 'All';
    eligibilityStatus = 'All';

    currentPage = 1;
    pageSize = 5;

    isLoading = false;
    errorMessage = '';

    // Load students when component initializes
    connectedCallback() {
        this.loadStudents();
    }

    async loadStudents() {
        this.isLoading = true;
        this.errorMessage = '';

        try {
            this.students = await getDemoStudents();
        } catch (error) {
            this.errorMessage = 'Unable to load demo students.';
            console.error(error);
        } finally {
            this.isLoading = false;
        }
    }

    // Student dropdown options
    get studentOptions() {
        return this.students.map(student => ({
            label: student.name,
            value: student.id
        }));
    }

    // Student selection
    async handleStudentChange(event) {

        this.selectedStudentId = event.detail.value;

        this.selectedStudent = this.students.find(
            student => student.id === this.selectedStudentId
        );

        this.clearFilters();
        await this.loadApplications();
    }

    // Load demo applications
    async loadApplications() {

        if (!this.selectedStudentId) {
            return;
        }

        this.isLoading = true;
        this.errorMessage = '';
        this.applications = [];

        try {
            this.applications = await getDemoApplications({
                studentId: this.selectedStudentId
            });

        } catch (error) {
            this.errorMessage = 'Unable to load applications.';
            console.error(error);

        } finally {
            this.isLoading = false;
        }
    }

    // Dashboard statistics
    get totalApplications() {
        return this.applications.length;
    }

    get eligibleApplications() {
        return this.applications.filter(
            app => app.eligibilityStatus === 'Eligible'
        ).length;
    }

    get selectedApplications() {
        return this.applications.filter(
            app => app.applicationStatus === 'Selected'
        ).length;
    }

    get rejectedApplications() {
        return this.applications.filter(
            app => app.applicationStatus === 'Rejected'
        ).length;
    }

    // Analytics percentages
    calculatePercentage(value) {
        return this.totalApplications
            ? Math.round((value / this.totalApplications) * 100)
            : 0;
    }

    get eligibilityPercentage() {
        return this.calculatePercentage(this.eligibleApplications);
    }

    get selectionPercentage() {
        return this.calculatePercentage(this.selectedApplications);
    }

    get rejectionPercentage() {
        return this.calculatePercentage(this.rejectedApplications);
    }

    // Progress bar styling
    get eligibilityStyle() {
        return `width: ${this.eligibilityPercentage}%`;
    }

    get selectionStyle() {
        return `width: ${this.selectionPercentage}%`;
    }

    get rejectionStyle() {
        return `width: ${this.rejectionPercentage}%`;
    }

    // Application status options
    get applicationStatusOptions() {
        return [
            { label: 'All', value: 'All' },
            { label: 'Applied', value: 'Applied' },
            { label: 'Selected', value: 'Selected' },
            { label: 'Rejected', value: 'Rejected' }
        ];
    }

    // Eligibility status options
    get eligibilityStatusOptions() {
        return [
            { label: 'All', value: 'All' },
            { label: 'Eligible', value: 'Eligible' },
            { label: 'Not Eligible', value: 'Not Eligible' }
        ];
    }

    // Search and filter handlers
    handleSearch(event) {
        this.searchKey = event.target.value;
        this.currentPage = 1;
    }

    handleApplicationStatus(event) {
        this.applicationStatus = event.detail.value;
        this.currentPage = 1;
    }

    handleEligibilityStatus(event) {
        this.eligibilityStatus = event.detail.value;
        this.currentPage = 1;
    }

    // Filter applications
    get filteredApplications() {

        const search = this.searchKey.toLowerCase();

        return this.applications.filter(app => {

            const matchesSearch =
                app.jobName.toLowerCase().includes(search);

            const matchesApplication =
                this.applicationStatus === 'All' ||
                app.applicationStatus === this.applicationStatus;

            const matchesEligibility =
                this.eligibilityStatus === 'All' ||
                app.eligibilityStatus === this.eligibilityStatus;

            return matchesSearch &&
                matchesApplication &&
                matchesEligibility;
        });
    }

    // Clear filters
    clearFilters() {
        this.searchKey = '';
        this.applicationStatus = 'All';
        this.eligibilityStatus = 'All';
        this.currentPage = 1;
    }

    // Pagination
    get totalPages() {
        return Math.max(
            1,
            Math.ceil(
                this.filteredApplications.length / this.pageSize
            )
        );
    }

    get paginatedApplications() {

        const start = (this.currentPage - 1) * this.pageSize;

        return this.filteredApplications.slice(
            start,
            start + this.pageSize
        );
    }

    get isFirstPage() {
        return this.currentPage === 1;
    }

    get isLastPage() {
        return this.currentPage >= this.totalPages;
    }

    get hasApplications() {
        return this.filteredApplications.length > 0;
    }

    handlePrevious() {
        if (!this.isFirstPage) {
            this.currentPage--;
        }
    }

    handleNext() {
        if (!this.isLastPage) {
            this.currentPage++;
        }
    }

    // Refresh dashboard
    async handleRefresh() {
        this.currentPage = 1;
        await this.loadApplications();
    }

    // Reset dashboard
    handleReset() {
        this.selectedStudentId = '';
        this.selectedStudent = null;
        this.applications = [];
        this.errorMessage = '';
        this.clearFilters();
    }

    // Export filtered applications as CSV
    handleExportCSV() {

        const headers = [
            'Job Name',
            'Application Status',
            'Eligibility Status',
            'Interview Result',
            'Application Date'
        ];

        const rows = this.filteredApplications.map(app => [
            app.jobName,
            app.applicationStatus,
            app.eligibilityStatus,
            app.interviewResult,
            app.applicationDate
        ]);

        const escapeCSV = value =>
            `"${String(value ?? '').replace(/"/g, '""')}"`;

        const csvContent = [headers, ...rows]
            .map(row => row.map(escapeCSV).join(','))
            .join('\r\n');

        const link = document.createElement('a');

        link.href =
            'data:text/csv;charset=utf-8,' +
            encodeURIComponent(csvContent);

        link.download = 'placement-demo-applications.csv';

        link.click();
    }
}