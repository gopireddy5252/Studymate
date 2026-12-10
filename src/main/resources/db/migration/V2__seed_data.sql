-- StudyMate Initial Reference & Clearly Labeled Sample Data (V2)
-- IMPORTANT: Sample papers and demonstration syllabus mappings are explicitly flagged (SAMPLE_DEMO)
-- and never presented as official verified university publications.

INSERT INTO roles (name, description) VALUES
('STUDENT', 'University student accessing books, papers, translations, and study intelligence'),
('MODERATOR', 'Academic content reviewer verifying contributed papers and topic mappings'),
('ADMIN', 'Platform administrator managing catalogue, permissions, and governance');

-- Seed initial target Indian universities
INSERT INTO universities (code, name, short_name, state, city, website_url, description, verified_coverage) VALUES
('JNTUH', 'Jawaharlal Nehru Technological University Hyderabad', 'JNTUH', 'Telangana', 'Hyderabad', 'https://jntuh.ac.in', 'State technological university serving engineering, pharmacy, and management students across Telangana.', FALSE),
('JNTUA', 'Jawaharlal Nehru Technological University Anantapur', 'JNTUA', 'Andhra Pradesh', 'Anantapur', 'https://www.jntua.ac.in', 'Premier technological university serving Rayalaseema region engineering and applied science colleges.', FALSE),
('OU', 'Osmania University', 'Osmania University', 'Telangana', 'Hyderabad', 'https://www.osmania.ac.in', 'Historic multidisciplinary state university offering B.Tech, B.Sc, B.Com, BBA, MCA, MBA, and M.Tech programs.', FALSE),
('GITAM', 'GITAM (Deemed to be University)', 'GITAM University', 'Andhra Pradesh', 'Visakhapatnam', 'https://www.gitam.edu', 'Multidisciplinary university with campuses in Visakhapatnam, Hyderabad, and Bengaluru.', FALSE);

-- Academic years & semesters (1-1 through 4-2)
INSERT INTO academic_years (year_number, label) VALUES
(1, '1st Year'),
(2, '2nd Year'),
(3, '3rd Year'),
(4, '4th Year');

INSERT INTO semesters (academic_year_id, semester_number, code, label) VALUES
(1, 1, '1-1', 'Semester 1 (1-1)'),
(1, 2, '1-2', 'Semester 2 (1-2)'),
(2, 3, '2-1', 'Semester 3 (2-1)'),
(2, 4, '2-2', 'Semester 4 (2-2)'),
(3, 5, '3-1', 'Semester 5 (3-1)'),
(3, 6, '3-2', 'Semester 6 (3-2)'),
(4, 7, '4-1', 'Semester 7 (4-1)'),
(4, 8, '4-2', 'Semester 8 (4-2)');

-- Programs per university (real degree structures)
INSERT INTO academic_programs (university_id, code, name, level, duration_years) VALUES
(1, 'BTECH', 'Bachelor of Technology', 'B.Tech', 4),
(1, 'MTECH', 'Master of Technology', 'M.Tech', 2),
(1, 'MBA', 'Master of Business Administration', 'MBA', 2),
(1, 'MCA', 'Master of Computer Applications', 'MCA', 2),
(2, 'BTECH', 'Bachelor of Technology', 'B.Tech', 4),
(2, 'MTECH', 'Master of Technology', 'M.Tech', 2),
(2, 'MBA', 'Master of Business Administration', 'MBA', 2),
(3, 'BTECH', 'Bachelor of Engineering / Technology', 'B.Tech', 4),
(3, 'BSC', 'Bachelor of Science', 'B.Sc', 3),
(3, 'BCOM', 'Bachelor of Commerce', 'B.Com', 3),
(3, 'BBA', 'Bachelor of Business Administration', 'BBA', 3),
(3, 'MCA', 'Master of Computer Applications', 'MCA', 2),
(4, 'BTECH', 'Bachelor of Technology', 'B.Tech', 4),
(4, 'BBA', 'Bachelor of Business Administration', 'BBA', 3),
(4, 'MBA', 'Master of Business Administration', 'MBA', 2);

-- Branches
INSERT INTO branches (program_id, code, name) VALUES
(1, 'CSE', 'Computer Science and Engineering'),
(1, 'ECE', 'Electronics and Communication Engineering'),
(1, 'EEE', 'Electrical and Electronics Engineering'),
(1, 'MECH', 'Mechanical Engineering'),
(5, 'CSE', 'Computer Science and Engineering'),
(5, 'ECE', 'Electronics and Communication Engineering'),
(8, 'CSE', 'Computer Science and Engineering'),
(9, 'MPC', 'Mathematics, Physics & Computer Science'),
(13, 'CSE', 'Computer Science and Engineering');

-- Regulations (kept distinct per university)
INSERT INTO regulations (university_id, code, name, effective_from_year, description) VALUES
(1, 'R22', 'JNTUH R22 Regulation', 2022, 'Revised B.Tech curriculum effective from 2022-23 academic batch'),
(1, 'R18', 'JNTUH R18 Regulation', 2018, 'B.Tech curriculum for 2018-2021 admitted batches'),
(2, 'R23', 'JNTUA R23 Regulation', 2023, 'NEP-aligned B.Tech curriculum effective 2023'),
(2, 'R20', 'JNTUA R20 Regulation', 2020, 'B.Tech R20 curriculum'),
(3, 'OU-CBCS', 'Osmania CBCS Regulation', 2019, 'Choice Based Credit System curriculum'),
(4, 'GITAM-2023', 'GITAM 2023 Regulation', 2023, 'Flexible credit curriculum 2023');

-- Core Subjects (including Maths I, Data Structures, Operating Systems, DBMS)
INSERT INTO subjects (code, name, short_name, department, description) VALUES
('MA101BS', 'Matrices and Calculus (Engineering Mathematics - I)', 'Maths 1A / M1', 'Mathematics', 'Matrices, eigenvalues, differential calculus, multivariable calculus, and vector integration for first-year semester 1.'),
('CS201ES', 'Data Structures', 'Data Structures', 'Computer Science', 'Linear and non-linear data structures, stacks, queues, linked lists, trees, graphs, sorting and searching.'),
('CS302PC', 'Operating Systems', 'Operating Systems', 'Computer Science', 'Process scheduling, deadlocks, memory management, virtual memory, and file systems.'),
('CS401PC', 'Database Management Systems', 'DBMS', 'Computer Science', 'Relational algebra, SQL, normalization, transaction management, concurrency control, and indexing.');

-- Subject Offerings
INSERT INTO subject_offerings (university_id, program_id, branch_id, regulation_id, semester_id, subject_id, credits) VALUES
(1, 1, 1, 1, 1, 1, 4.0), -- JNTUH B.Tech CSE R22 Sem 1-1: Maths 1A
(1, 1, 1, 1, 3, 2, 4.0), -- JNTUH B.Tech CSE R22 Sem 2-1: Data Structures
(1, 1, 1, 1, 4, 3, 3.0), -- JNTUH B.Tech CSE R22 Sem 2-2: Operating Systems
(1, 1, 1, 1, 4, 4, 4.0), -- JNTUH B.Tech CSE R22 Sem 2-2: DBMS
(2, 5, 5, 3, 1, 1, 4.0), -- JNTUA B.Tech CSE R23 Sem 1-1: Maths 1A
(3, 8, 7, 5, 1, 1, 4.0), -- Osmania B.Tech CSE CBCS Sem 1-1: Maths 1A
(4, 13, 9, 6, 1, 1, 4.0); -- GITAM B.Tech CSE Sem 1-1: Maths 1A

-- Syllabus Versions (marked SAMPLE_DEMO until official university PDF verified)
INSERT INTO syllabus_versions (subject_offering_id, version_label, verification_status, effective_year, is_current) VALUES
(1, 'R22-M1-DEMO-v1', 'SAMPLE_DEMO', 2022, TRUE),
(2, 'R22-DS-DEMO-v1', 'SAMPLE_DEMO', 2022, TRUE),
(3, 'R22-OS-DEMO-v1', 'SAMPLE_DEMO', 2022, TRUE);

-- Units for Maths 1A (syllabus_version_id = 1)
INSERT INTO units (syllabus_version_id, unit_number, title, summary) VALUES
(1, 1, 'Matrices', 'Rank of a matrix, echelon form, normal form, system of linear equations, Gauss-Jordan method.'),
(1, 2, 'Eigenvalues and Eigenvectors', 'Cayley-Hamilton theorem, diagonalization, quadratic forms and nature of quadratic forms.'),
(1, 3, 'Calculus & Mean Value Theorems', 'Rolle, Lagrange, Cauchy mean value theorems, Taylor and Maclaurin series, maxima and minima.'),
(1, 4, 'Multivariable Calculus (Partial Differentiation)', 'Partial derivatives, Jacobians, functional dependence, maxima and minima of two variables.'),
(1, 5, 'Multiple Integrals', 'Double and triple integrals, change of order of integration, polar and spherical coordinates.');

-- Units for Data Structures (syllabus_version_id = 2)
INSERT INTO units (syllabus_version_id, unit_number, title, summary) VALUES
(2, 1, 'Linear Data Structures (Arrays, Stacks, Queues & Linked Lists)', 'ADTs, singly/doubly linked lists, stack applications, circular queues.'),
(2, 2, 'Trees & Binary Search Trees', 'Binary tree traversals, BST operations, AVL rotations, B-Trees.'),
(2, 3, 'Graphs & Searching / Sorting', 'BFS, DFS, Dijkstra, MST, QuickSort, MergeSort, Hashing.');

-- Topics for Maths 1A
INSERT INTO topics (unit_id, title, keywords, display_order) VALUES
(1, 'Rank of a Matrix & Echelon Form', 'rank,echelon,normal form,matrix', 1),
(1, 'Consistency of Linear Equations (Non-Homogeneous & Homogeneous)', 'linear equations,consistency,rank', 2),
(2, 'Cayley-Hamilton Theorem & Inverse of Matrix', 'cayley-hamilton,characteristic equation,inverse', 1),
(2, 'Eigenvalues, Eigenvectors & Diagonalization', 'eigenvalues,eigenvectors,diagonalization', 2),
(2, 'Reduction of Quadratic Form to Canonical Form', 'quadratic form,canonical,orthogonal', 3),
(3, 'Lagrange & Rolle Mean Value Theorems', 'mean value theorem,lagrange,rolle', 1),
(4, 'Jacobians & Maxima/Minima of Functions of Two Variables', 'jacobian,maxima,minima,partial', 1),
(5, 'Double Integrals & Change of Order of Integration', 'double integral,order of integration', 1);

-- Topics for Data Structures
INSERT INTO topics (unit_id, title, keywords, display_order) VALUES
(6, 'Arrays & Asymptotic Notation', 'arrays,time complexity,big-o', 1),
(6, 'Singly & Doubly Linked Lists', 'linked list,pointers,insertion,deletion', 2),
(6, 'Stack Applications (Infix to Postfix)', 'stack,postfix,evaluation', 3),
(6, 'Circular Queue & Priority Queue', 'queue,circular queue', 4),
(7, 'AVL Tree Rotations & Binary Search Trees', 'avl,bst,rotations', 1),
(8, 'BFS, DFS & Shortest Path Algorithms', 'graph,bfs,dfs,dijkstra', 1);

-- Book Providers
INSERT INTO book_providers (code, name, provider_type, base_url) VALUES
('OPEN_LIBRARY', 'Open Library', 'METADATA_AND_OPEN', 'https://openlibrary.org'),
('GOOGLE_BOOKS', 'Google Books', 'METADATA_AND_PREVIEW', 'https://books.google.com'),
('OPENSTAX', 'OpenStax', 'OPEN_ACCESS', 'https://openstax.org');

-- Sample Reference Books (clearly respecting copyright: commercial books are METADATA_ONLY; open books are OPEN_ACCESS)
INSERT INTO books (title, subtitle, authors, primary_subject_id, description, language, open_access, license_name) VALUES
('Higher Engineering Mathematics', 'Comprehensive Engineering Mathematics Textbook', 'B. S. Grewal', 1, 'Standard reference text covering matrices, eigenvalues, calculus, and differential equations for Indian engineering universities.', 'English', FALSE, 'Commercial Copyright (Metadata & Library Links Only)'),
('Calculus Volume 1', 'OpenStax Open Textbook', 'Gilbert Strang, Edwin Herman', 1, 'Peer-reviewed open-access textbook covering limits, derivatives, mean value theorems, and integration.', 'English', TRUE, 'CC BY-NC-SA 4.0'),
('Data Structures and Algorithm Analysis in C', 'Classic Data Structures Reference', 'Mark Allen Weiss', 2, 'Core textbook covering lists, stacks, queues, trees, hashing, and graph algorithms.', 'English', FALSE, 'Commercial Copyright (Metadata & Library Links Only)'),
('Operating System Concepts', 'Silberschatz OS Textbook', 'Abraham Silberschatz, Peter Baer Galvin, Greg Gagne', 3, 'Foundational textbook covering OS processes, scheduling, synchronization, deadlocks, and virtual memory.', 'English', FALSE, 'Commercial Copyright (Metadata & Library Links Only)');

INSERT INTO book_editions (book_id, isbn_10, isbn_13, publisher, edition_label, publication_year, page_count, preview_url) VALUES
(1, '8193328493', '9788193328491', 'Khanna Publishers', '44th Edition', 2017, 1344, 'https://books.google.co.in'),
(2, '193816802X', '9781938168024', 'OpenStax', '1st Edition', 2016, 870, 'https://openstax.org/details/books/calculus-volume-1'),
(3, '0201498405', '9780201498400', 'Pearson', '2nd Edition', 1997, 511, 'https://books.google.co.in'),
(4, '1119800366', '9781119800361', 'Wiley', '10th Edition', 2018, 976, 'https://books.google.co.in');

INSERT INTO book_listings (book_edition_id, provider_id, external_id, listing_url, access_type, permission_status) VALUES
(1, 2, 'khanna-b-s-grewal', 'https://books.google.co.in/books?q=9788193328491', 'EXTERNAL_METADATA', 'METADATA_ONLY'),
(2, 3, 'openstax-calculus-1', 'https://openstax.org/details/books/calculus-volume-1', 'OPEN_ACCESS_WEB', 'OPEN_ACCESS'),
(3, 1, 'OL7353617M', 'https://openlibrary.org/isbn/9780201498400', 'EXTERNAL_METADATA', 'METADATA_ONLY'),
(4, 2, 'wiley-os-10e', 'https://books.google.co.in/books?q=9781119800361', 'EXTERNAL_METADATA', 'METADATA_ONLY');

INSERT INTO topic_book_mappings (topic_id, book_id, relevance_note, verified) VALUES
(1, 1, 'Chapter 2: Matrices and Linear Systems (Reference Mapping)', FALSE),
(3, 1, 'Chapter 2: Cayley-Hamilton Theorem (Reference Mapping)', FALSE),
(6, 2, 'Chapter 4: Mean Value Theorem (OpenStax CC BY-NC-SA)', TRUE),
(9, 3, 'Chapter 1-3: Lists, Stacks & Queues (Reference Mapping)', FALSE);

-- Paper Sources & 5-Year Sample/Demo Papers for Maths 1A (so exam probability engine works transparently on real DB records)
INSERT INTO paper_sources (name, source_type, official_url) VALUES
('StudyMate Sample Model Dataset', 'SAMPLE_DEMO', NULL);

INSERT INTO question_papers (subject_offering_id, source_id, examination_name, exam_type, exam_year, exam_month, paper_code, max_marks, verification_status, permission_status, is_sample_demo) VALUES
(1, 1, 'Demo Sample Paper - I B.Tech I Sem Matrices & Calculus (2024)', 'REGULAR', 2024, 'January', 'DEMO-M1-2024', 75, 'SAMPLE_DEMO', 'PREVIEW_ONLY', TRUE),
(1, 1, 'Demo Sample Paper - I B.Tech I Sem Matrices & Calculus (2023)', 'REGULAR', 2023, 'February', 'DEMO-M1-2023', 75, 'SAMPLE_DEMO', 'PREVIEW_ONLY', TRUE),
(1, 1, 'Demo Sample Paper - I B.Tech I Sem Matrices & Calculus (2022)', 'REGULAR', 2022, 'March', 'DEMO-M1-2022', 75, 'SAMPLE_DEMO', 'PREVIEW_ONLY', TRUE),
(1, 1, 'Demo Sample Paper - I B.Tech I Sem Matrices & Calculus (2021)', 'SUPPLY', 2021, 'August', 'DEMO-M1-2021', 75, 'SAMPLE_DEMO', 'PREVIEW_ONLY', TRUE),
(1, 1, 'Demo Sample Paper - I B.Tech I Sem Matrices & Calculus (2020)', 'REGULAR', 2020, 'January', 'DEMO-M1-2020', 75, 'SAMPLE_DEMO', 'PREVIEW_ONLY', TRUE),
(2, 1, 'Demo Sample Paper - II B.Tech I Sem Data Structures (2024)', 'REGULAR', 2024, 'December', 'DEMO-DS-2024', 75, 'SAMPLE_DEMO', 'PREVIEW_ONLY', TRUE);

-- Sample Questions across the 5 Demo Maths 1A papers for transparent frequency & marks analytics
INSERT INTO questions (question_paper_id, question_number, question_text, marks, question_type, difficulty_level) VALUES
(1, '2(a)', 'Find the rank of a 4x4 matrix by reducing it to echelon form.', 10, 'LONG_ANSWER', 'MEDIUM'),
(1, '3(a)', 'Verify Cayley-Hamilton theorem for matrix A and hence find A^-1.', 10, 'LONG_ANSWER', 'MEDIUM'),
(1, '4(b)', 'Reduce the quadratic form 3x^2 + 5y^2 + 3z^2 - 2yz + 2zx - 2xy to canonical form by orthogonal transformation.', 10, 'LONG_ANSWER', 'HARD'),
(1, '6(a)', 'Evaluate double integral by changing the order of integration.', 10, 'LONG_ANSWER', 'MEDIUM'),
(2, '2(b)', 'Test for consistency of the system of linear equations and solve completely.', 10, 'LONG_ANSWER', 'MEDIUM'),
(2, '3(a)', 'State and verify Cayley-Hamilton theorem for the given 3x3 matrix and compute A^4.', 10, 'LONG_ANSWER', 'MEDIUM'),
(2, '5(a)', 'Find the eigenvalues and corresponding eigenvectors of the symmetric matrix.', 10, 'LONG_ANSWER', 'MEDIUM'),
(2, '7(b)', 'Find the extreme values of f(x,y) = x^3 + y^3 - 3axy using partial derivatives.', 10, 'LONG_ANSWER', 'HARD'),
(3, '2(a)', 'Reduce matrix A to normal form PAQ and determine its rank.', 10, 'LONG_ANSWER', 'MEDIUM'),
(3, '3(b)', 'Verify Cayley-Hamilton theorem and find A^-1 and A^3.', 10, 'LONG_ANSWER', 'MEDIUM'),
(3, '5(b)', 'Verify Lagrange Mean Value Theorem for f(x) = x(x-1)(x-2) in [0, 1/2].', 10, 'LONG_ANSWER', 'EASY'),
(3, '8(a)', 'Change the order of integration and evaluate the double integral over region R.', 10, 'LONG_ANSWER', 'MEDIUM'),
(4, '2(a)', 'Solve the non-homogeneous linear system using Gauss-Jordan method.', 10, 'LONG_ANSWER', 'MEDIUM'),
(4, '3(a)', 'Find the inverse of matrix A using Cayley-Hamilton theorem.', 10, 'LONG_ANSWER', 'MEDIUM'),
(4, '4(a)', 'Determine the nature, rank, index and signature of the quadratic form.', 10, 'LONG_ANSWER', 'HARD'),
(5, '2(b)', 'Find the value of k such that the system of equations has non-trivial solutions.', 10, 'LONG_ANSWER', 'MEDIUM'),
(5, '3(a)', 'Verify Cayley-Hamilton theorem for matrix A and find A^-1.', 10, 'LONG_ANSWER', 'MEDIUM'),
(5, '6(b)', 'Show that u, v, w are functionally dependent using Jacobian and find the relation.', 10, 'LONG_ANSWER', 'MEDIUM'),
(6, '2(a)', 'Convert an infix expression with parentheses into postfix notation using a Stack.', 10, 'LONG_ANSWER', 'EASY'),
(6, '4(a)', 'Explain AVL tree rotations (LL, RR, LR, RL) with a step-by-step insertion example.', 10, 'LONG_ANSWER', 'MEDIUM');

INSERT INTO question_topic_mappings (question_id, topic_id, confidence_score, mapping_source, verified) VALUES
(1, 1, 0.95, 'DEMO_CURATED', FALSE),
(2, 3, 0.98, 'DEMO_CURATED', FALSE),
(3, 5, 0.96, 'DEMO_CURATED', FALSE),
(4, 8, 0.94, 'DEMO_CURATED', FALSE),
(5, 2, 0.95, 'DEMO_CURATED', FALSE),
(6, 3, 0.97, 'DEMO_CURATED', FALSE),
(7, 4, 0.96, 'DEMO_CURATED', FALSE),
(8, 7, 0.93, 'DEMO_CURATED', FALSE),
(9, 1, 0.95, 'DEMO_CURATED', FALSE),
(10, 3, 0.98, 'DEMO_CURATED', FALSE),
(11, 6, 0.94, 'DEMO_CURATED', FALSE),
(12, 8, 0.95, 'DEMO_CURATED', FALSE),
(13, 2, 0.92, 'DEMO_CURATED', FALSE),
(14, 3, 0.98, 'DEMO_CURATED', FALSE),
(15, 5, 0.95, 'DEMO_CURATED', FALSE),
(16, 2, 0.94, 'DEMO_CURATED', FALSE),
(17, 3, 0.98, 'DEMO_CURATED', FALSE),
(18, 7, 0.93, 'DEMO_CURATED', FALSE),
(19, 11, 0.97, 'DEMO_CURATED', FALSE),
(20, 13, 0.96, 'DEMO_CURATED', FALSE);
