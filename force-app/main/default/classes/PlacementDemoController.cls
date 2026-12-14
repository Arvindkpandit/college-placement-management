public with sharing class PlacementDemoController {

    @AuraEnabled(cacheable=true)
    public static List<Map<String, Object>> getDemoStudents() {

        return new List<Map<String, Object>>{

            new Map<String, Object>{
                'id' => 'STU001',
                'name' => 'Rahul Sharma',
                'cgpa' => 8.75,
                'branch' => 'Computer Science Engineering'
            },

            new Map<String, Object>{
                'id' => 'STU002',
                'name' => 'Priya Verma',
                'cgpa' => 9.20,
                'branch' => 'Artificial Intelligence'
            },

            new Map<String, Object>{
                'id' => 'STU003',
                'name' => 'Aman Gupta',
                'cgpa' => 7.40,
                'branch' => 'Information Technology'
            }
        };
    }

    @AuraEnabled(cacheable=true)
    public static List<Map<String, Object>> getDemoApplications(
        String studentId
    ) {

        List<Map<String, Object>> applications =
            new List<Map<String, Object>>();

        if (studentId == 'STU001') {

            applications.add(createApplication(
                'APP001', 'Software Developer',
                'Selected', 'Eligible', 'Selected',
                '2026-09-05'
            ));

            applications.add(createApplication(
                'APP002', 'Salesforce Developer',
                'Applied', 'Eligible', 'Pending',
                '2026-09-06'
            ));

            applications.add(createApplication(
                'APP003', 'Data Analyst',
                'Rejected', 'Not Eligible', 'Pending',
                '2026-09-07'
            ));

        } else if (studentId == 'STU002') {

            applications.add(createApplication(
                'APP004', 'AI Engineer',
                'Selected', 'Eligible', 'Selected',
                '2026-09-05'
            ));

            applications.add(createApplication(
                'APP005', 'Machine Learning Engineer',
                'Selected', 'Eligible', 'Selected',
                '2026-09-06'
            ));

            applications.add(createApplication(
                'APP006', 'Backend Developer',
                'Applied', 'Eligible', 'Pending',
                '2026-09-07'
            ));

        } else if (studentId == 'STU003') {

            applications.add(createApplication(
                'APP007', 'Java Developer',
                'Applied', 'Eligible', 'Pending',
                '2026-09-05'
            ));

            applications.add(createApplication(
                'APP008', 'Cloud Engineer',
                'Rejected', 'Not Eligible', 'Pending',
                '2026-09-06'
            ));
        }

        return applications;
    }

    private static Map<String, Object> createApplication(
        String applicationId,
        String jobName,
        String applicationStatus,
        String eligibilityStatus,
        String interviewResult,
        String applicationDate
    ) {

        return new Map<String, Object>{
            'id' => applicationId,
            'jobName' => jobName,
            'applicationStatus' => applicationStatus,
            'eligibilityStatus' => eligibilityStatus,
            'interviewResult' => interviewResult,
            'applicationDate' => applicationDate
        };
    }
}