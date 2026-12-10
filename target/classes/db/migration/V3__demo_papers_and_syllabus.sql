-- StudyMate Enriched Demo Catalogue, Syllabus Units, Demo Papers & Reference Books (V3)
-- Every demo paper is explicitly flagged is_sample_demo = TRUE and verification_status = 'SAMPLE_DEMO'.

-- Additional subject offerings for JNTUA, Osmania, and GITAM
INSERT INTO subject_offerings (university_id, program_id, branch_id, regulation_id, semester_id, subject_id, credits)
SELECT u.id, p.id, b.id, r.id, sem.id, s.id, 4.0
FROM universities u
JOIN academic_programs p ON p.university_id = u.id AND p.code = 'BTECH'
JOIN branches b ON b.program_id = p.id AND b.code = 'CSE'
JOIN regulations r ON r.university_id = u.id AND r.code = 'R23'
JOIN semesters sem ON sem.code = '2-1'
JOIN subjects s ON s.code = 'CS201ES'
WHERE u.code = 'JNTUA';

INSERT INTO subject_offerings (university_id, program_id, branch_id, regulation_id, semester_id, subject_id, credits)
SELECT u.id, p.id, b.id, r.id, sem.id, s.id, 3.0
FROM universities u
JOIN academic_programs p ON p.university_id = u.id AND p.code = 'BTECH'
JOIN branches b ON b.program_id = p.id AND b.code = 'CSE'
JOIN regulations r ON r.university_id = u.id AND r.code = 'OU-CBCS'
JOIN semesters sem ON sem.code = '2-2'
JOIN subjects s ON s.code = 'CS302PC'
WHERE u.code = 'OU';

INSERT INTO subject_offerings (university_id, program_id, branch_id, regulation_id, semester_id, subject_id, credits)
SELECT u.id, p.id, b.id, r.id, sem.id, s.id, 4.0
FROM universities u
JOIN academic_programs p ON p.university_id = u.id AND p.code = 'BTECH'
JOIN branches b ON b.program_id = p.id AND b.code = 'CSE'
JOIN regulations r ON r.university_id = u.id AND r.code = 'GITAM-2023'
JOIN semesters sem ON sem.code = '2-2'
JOIN subjects s ON s.code = 'CS401PC'
WHERE u.code = 'GITAM';

-- Units for Operating Systems (syllabus_version_id = 3)
INSERT INTO units (syllabus_version_id, unit_number, title, summary) VALUES
(3, 1, 'OS Overview & Process Management', 'System calls, process states, PCB, CPU scheduling algorithms (FCFS, SJF, RR, Priority).'),
(3, 2, 'Process Synchronization & Deadlocks', 'Critical section problem, semaphores, monitors, Banker algorithm, deadlock prevention and recovery.'),
(3, 3, 'Memory Management & Virtual Memory', 'Paging, segmentation, page replacement algorithms (FIFO, LRU, Optimal), thrashing.');

INSERT INTO topics (unit_id, title, keywords, display_order)
SELECT un.id, 'CPU Scheduling Algorithms (SJF, Round Robin, Priority)', 'cpu scheduling,sjf,round robin,turnaround time', 1
FROM units un WHERE un.syllabus_version_id = 3 AND un.unit_number = 1;

INSERT INTO topics (unit_id, title, keywords, display_order)
SELECT un.id, 'Deadlock Avoidance & Banker Algorithm', 'deadlock,banker algorithm,safe state', 1
FROM units un WHERE un.syllabus_version_id = 3 AND un.unit_number = 2;

INSERT INTO topics (unit_id, title, keywords, display_order)
SELECT un.id, 'Page Replacement Algorithms (LRU, FIFO, Optimal)', 'paging,virtual memory,lru,fifo,page fault', 1
FROM units un WHERE un.syllabus_version_id = 3 AND un.unit_number = 3;

-- Additional Reference Books (with real ISBNs for metadata lookup)
INSERT INTO books (title, subtitle, authors, primary_subject_id, description, language, open_access, license_name) VALUES
('Advanced Engineering Mathematics', 'Comprehensive Matrix, Calculus & Differential Equations Text', 'Erwin Kreyszig', 1, 'Widely used international reference for linear algebra, vector calculus, and Fourier analysis.', 'English', FALSE, 'Commercial Copyright (Metadata & Library Links Only)'),
('Database System Concepts', 'Foundational DBMS Textbook', 'Abraham Silberschatz, Henry F. Korth, S. Sudarshan', 4, 'Standard university textbook covering ER modeling, relational algebra, SQL, normalization, and transactions.', 'English', FALSE, 'Commercial Copyright (Metadata & Library Links Only)');

INSERT INTO book_editions (book_id, isbn_10, isbn_13, publisher, edition_label, publication_year, page_count, preview_url)
SELECT b.id, '0470458364', '9780470458365', 'Wiley', '10th Edition', 2011, 1280, 'https://books.google.co.in/books?q=9780470458365'
FROM books b WHERE b.title = 'Advanced Engineering Mathematics';

INSERT INTO book_editions (book_id, isbn_10, isbn_13, publisher, edition_label, publication_year, page_count, preview_url)
SELECT b.id, '0078022150', '9780078022159', 'McGraw Hill', '7th Edition', 2019, 1376, 'https://books.google.co.in/books?q=9780078022159'
FROM books b WHERE b.title = 'Database System Concepts';

-- Additional Clearly Labeled Demo Question Papers for JNTUA, OU, GITAM, and JNTUH
INSERT INTO question_papers (subject_offering_id, source_id, examination_name, exam_type, exam_year, exam_month, paper_code, max_marks, verification_status, permission_status, is_sample_demo)
SELECT so.id, 1, 'Demo Sample Paper - JNTUA I B.Tech I Sem Matrices & Calculus (2024)', 'REGULAR', 2024, 'January', 'DEMO-JNTUA-M1-2024', 70, 'SAMPLE_DEMO', 'PREVIEW_ONLY', TRUE
FROM subject_offerings so
JOIN universities u ON so.university_id = u.id
JOIN subjects s ON so.subject_id = s.id
WHERE u.code = 'JNTUA' AND s.code = 'MA101BS';

INSERT INTO question_papers (subject_offering_id, source_id, examination_name, exam_type, exam_year, exam_month, paper_code, max_marks, verification_status, permission_status, is_sample_demo)
SELECT so.id, 1, 'Demo Sample Paper - Osmania B.E. I Sem Matrices & Calculus (2023)', 'REGULAR', 2023, 'March', 'DEMO-OU-M1-2023', 70, 'SAMPLE_DEMO', 'PREVIEW_ONLY', TRUE
FROM subject_offerings so
JOIN universities u ON so.university_id = u.id
JOIN subjects s ON so.subject_id = s.id
WHERE u.code = 'OU' AND s.code = 'MA101BS';

INSERT INTO question_papers (subject_offering_id, source_id, examination_name, exam_type, exam_year, exam_month, paper_code, max_marks, verification_status, permission_status, is_sample_demo)
SELECT so.id, 1, 'Demo Sample Paper - GITAM B.Tech I Sem Engineering Mathematics-I (2024)', 'REGULAR', 2024, 'May', 'DEMO-GITAM-M1-2024', 60, 'SAMPLE_DEMO', 'PREVIEW_ONLY', TRUE
FROM subject_offerings so
JOIN universities u ON so.university_id = u.id
JOIN subjects s ON so.subject_id = s.id
WHERE u.code = 'GITAM' AND s.code = 'MA101BS';

INSERT INTO question_papers (subject_offering_id, source_id, examination_name, exam_type, exam_year, exam_month, paper_code, max_marks, verification_status, permission_status, is_sample_demo)
SELECT so.id, 1, 'Demo Sample Paper - JNTUH II B.Tech II Sem Operating Systems (2024)', 'REGULAR', 2024, 'May', 'DEMO-JNTUH-OS-2024', 75, 'SAMPLE_DEMO', 'PREVIEW_ONLY', TRUE
FROM subject_offerings so
JOIN universities u ON so.university_id = u.id
JOIN subjects s ON so.subject_id = s.id
WHERE u.code = 'JNTUH' AND s.code = 'CS302PC';

INSERT INTO question_papers (subject_offering_id, source_id, examination_name, exam_type, exam_year, exam_month, paper_code, max_marks, verification_status, permission_status, is_sample_demo)
SELECT so.id, 1, 'Demo Sample Paper - JNTUH II B.Tech II Sem Database Management Systems (2024)', 'REGULAR', 2024, 'May', 'DEMO-JNTUH-DBMS-2024', 75, 'SAMPLE_DEMO', 'PREVIEW_ONLY', TRUE
FROM subject_offerings so
JOIN universities u ON so.university_id = u.id
JOIN subjects s ON so.subject_id = s.id
WHERE u.code = 'JNTUH' AND s.code = 'CS401PC';

-- Sample questions for OS and JNTUA/OU/GITAM Maths demo papers
INSERT INTO questions (question_paper_id, question_number, question_text, marks, question_type, difficulty_level)
SELECT qp.id, '2(a)', 'Compare FCFS, SJF (Preemptive), and Round Robin CPU scheduling with Gantt chart and average waiting time.', 10, 'LONG_ANSWER', 'MEDIUM'
FROM question_papers qp WHERE qp.paper_code = 'DEMO-JNTUH-OS-2024';

INSERT INTO questions (question_paper_id, question_number, question_text, marks, question_type, difficulty_level)
SELECT qp.id, '4(a)', 'Explain Banker algorithm for deadlock avoidance and determine if the given allocation state is safe.', 10, 'LONG_ANSWER', 'HARD'
FROM question_papers qp WHERE qp.paper_code = 'DEMO-JNTUH-OS-2024';

INSERT INTO questions (question_paper_id, question_number, question_text, marks, question_type, difficulty_level)
SELECT qp.id, '6(a)', 'Compute page faults for reference string using FIFO, LRU, and Optimal page replacement (3 frames).', 10, 'LONG_ANSWER', 'MEDIUM'
FROM question_papers qp WHERE qp.paper_code = 'DEMO-JNTUH-OS-2024';

INSERT INTO questions (question_paper_id, question_number, question_text, marks, question_type, difficulty_level)
SELECT qp.id, '2(a)', 'Find the rank of the 4x4 matrix by reducing to normal form PAQ.', 10, 'LONG_ANSWER', 'MEDIUM'
FROM question_papers qp WHERE qp.paper_code = 'DEMO-JNTUA-M1-2024';

INSERT INTO questions (question_paper_id, question_number, question_text, marks, question_type, difficulty_level)
SELECT qp.id, '3(a)', 'Verify Cayley-Hamilton theorem for matrix A and determine A^-1 and A^2.', 10, 'LONG_ANSWER', 'MEDIUM'
FROM question_papers qp WHERE qp.paper_code = 'DEMO-OU-M1-2023';

INSERT INTO questions (question_paper_id, question_number, question_text, marks, question_type, difficulty_level)
SELECT qp.id, '4(a)', 'Find eigenvalues and eigenvectors of the real symmetric matrix and diagonalize it.', 10, 'LONG_ANSWER', 'MEDIUM'
FROM question_papers qp WHERE qp.paper_code = 'DEMO-GITAM-M1-2024';
