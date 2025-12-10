/*
 Navicat Premium Dump SQL

 Source Server         : mysqlA
 Source Server Type    : MySQL
 Source Server Version : 80040 (8.0.40)
 Source Host           : localhost:3306
 Source Schema         : student_management_system031

 Target Server Type    : MySQL
 Target Server Version : 80040 (8.0.40)
 File Encoding         : 65001

 Date: 10/12/2025 11:22:16
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for classes031
-- ----------------------------
DROP TABLE IF EXISTS `classes031`;
CREATE TABLE `classes031`  (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'DI-001 主键ID',
  `class_code` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT 'DI-015 班级代码',
  `class_name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT 'DI-016 班级名称',
  `major_id` int NOT NULL COMMENT 'DI-017 所属专业ID（FK→majors031.id）',
  `grade_year` int NULL DEFAULT NULL COMMENT 'DI-018 年级',
  `counselor` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'DI-019 辅导员',
  `student_count` int NOT NULL DEFAULT 0 COMMENT 'DI-020 班级学生数（触发器维护）',
  `class_description` varchar(512) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'DI-021 班级描述',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `class_code`(`class_code` ASC) USING BTREE,
  INDEX `fk_classes031_major`(`major_id` ASC) USING BTREE,
  CONSTRAINT `fk_classes031_major` FOREIGN KEY (`major_id`) REFERENCES `majors031` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = 'D2 班级信息表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for courses031
-- ----------------------------
DROP TABLE IF EXISTS `courses031`;
CREATE TABLE `courses031`  (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'DI-001 主键ID',
  `course_code` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT 'DI-047 课程代码',
  `course_name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT 'DI-048 课程名称',
  `credits` int NULL DEFAULT NULL COMMENT 'DI-049 学分',
  `hours` int NULL DEFAULT NULL COMMENT 'DI-050 学时',
  `course_nature` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT 'DI-051 课程性质（必修/选修）',
  `dept_id` int NULL DEFAULT NULL COMMENT 'DI-052 开课院系ID（FK→departments031.id，可空）',
  `course_description` varchar(512) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'DI-053 课程说明',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `course_code`(`course_code` ASC) USING BTREE,
  INDEX `fk_courses031_dept`(`dept_id` ASC) USING BTREE,
  CONSTRAINT `fk_courses031_dept` FOREIGN KEY (`dept_id`) REFERENCES `departments031` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = 'D5 课程信息表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for departments031
-- ----------------------------
DROP TABLE IF EXISTS `departments031`;
CREATE TABLE `departments031`  (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'DI-001 主键ID',
  `dept_code` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT 'DI-037 院系代码',
  `dept_name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT 'DI-038 院系名称',
  `dept_description` varchar(512) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'DI-039 院系说明',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `dept_code`(`dept_code` ASC) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = 'D4 院系信息表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for grades031
-- ----------------------------
DROP TABLE IF EXISTS `grades031`;
CREATE TABLE `grades031`  (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'DI-001 主键ID',
  `student_id` int NOT NULL COMMENT 'DI-012 学生ID（FK→students031.id）',
  `course_id` int NOT NULL COMMENT 'DI-054 课程ID（FK→courses031.id）',
  `term` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT 'DI-055 学期',
  `score` decimal(5, 2) NULL DEFAULT NULL COMMENT 'DI-056 成绩',
  `grade_type` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT 'DI-057 成绩类型（正常/补考/重修）',
  `grade_point` decimal(4, 2) NULL DEFAULT NULL COMMENT 'DI-058 绩点',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `uq_grades031`(`student_id` ASC, `course_id` ASC, `term` ASC) USING BTREE COMMENT '同一学生+课程+学期唯一',
  INDEX `fk_grades031_course`(`course_id` ASC) USING BTREE,
  CONSTRAINT `fk_grades031_course` FOREIGN KEY (`course_id`) REFERENCES `courses031` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `fk_grades031_student` FOREIGN KEY (`student_id`) REFERENCES `students031` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = 'D6 成绩信息表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for majors031
-- ----------------------------
DROP TABLE IF EXISTS `majors031`;
CREATE TABLE `majors031`  (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'DI-001 主键ID',
  `major_code` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT 'DI-027 专业代码',
  `major_name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT 'DI-028 专业名称',
  `dept_id` int NOT NULL COMMENT 'DI-029 所属院系ID（FK→departments031.id）',
  `major_description` varchar(512) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'DI-030 专业说明',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `major_code`(`major_code` ASC) USING BTREE,
  INDEX `fk_majors031_dept`(`dept_id` ASC) USING BTREE,
  CONSTRAINT `fk_majors031_dept` FOREIGN KEY (`dept_id`) REFERENCES `departments031` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = 'D3 专业信息表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for rewards_punishments031
-- ----------------------------
DROP TABLE IF EXISTS `rewards_punishments031`;
CREATE TABLE `rewards_punishments031`  (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'DI-001 主键ID',
  `student_id` int NOT NULL COMMENT 'DI-012 学生ID（FK→students031.id）',
  `rp_type` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT 'DI-067 奖惩类型（奖/惩）',
  `title` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'DI-068 标题',
  `reason` varchar(512) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'DI-069 事由',
  `level` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'DI-070 级别',
  `issuer` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'DI-071 发文单位',
  `date` date NULL DEFAULT NULL COMMENT 'DI-072 日期',
  `points` int NULL DEFAULT NULL COMMENT 'DI-073 分值（可空）',
  `created_by` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'DI-074 录入人',
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `fk_rewards031_student`(`student_id` ASC) USING BTREE,
  CONSTRAINT `fk_rewards031_student` FOREIGN KEY (`student_id`) REFERENCES `students031` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = 'D7 奖惩信息表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for students031
-- ----------------------------
DROP TABLE IF EXISTS `students031`;
CREATE TABLE `students031`  (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'DI-001 主键ID',
  `student_no` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT 'DI-002 学号',
  `student_name` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT 'DI-003 学生姓名',
  `gender` char(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT 'DI-004 性别（男/女）',
  `status` varchar(16) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL DEFAULT '在读' COMMENT 'DI-005 学籍状态',
  `ethnicity` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'DI-006 民族',
  `dob` date NULL DEFAULT NULL COMMENT 'DI-007 出生日期',
  `id_card` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'DI-008 身份证号',
  `phone` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'DI-009 电话',
  `email` varchar(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'DI-010 邮箱',
  `address` varchar(512) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT 'DI-011 地址',
  `class_id` int NULL DEFAULT NULL COMMENT 'DI-012 所在班级ID（FK→classes031.id）',
  `enrollment_year` int NULL DEFAULT NULL COMMENT 'DI-013 入学年份',
  PRIMARY KEY (`id`) USING BTREE,
  UNIQUE INDEX `student_no`(`student_no` ASC) USING BTREE,
  INDEX `fk_students031_class`(`class_id` ASC) USING BTREE,
  CONSTRAINT `fk_students031_class` FOREIGN KEY (`class_id`) REFERENCES `classes031` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `chk_students031_gender` CHECK (`gender` in (_utf8mb4'男',_utf8mb4'女')),
  CONSTRAINT `chk_students031_status` CHECK (`status` in (_utf8mb4'在读',_utf8mb4'休学',_utf8mb4'退学',_utf8mb4'毕业'))
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = 'D1 学生信息表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- View structure for v_student_info031
-- ----------------------------
DROP VIEW IF EXISTS `v_student_info031`;
CREATE ALGORITHM = UNDEFINED SQL SECURITY DEFINER VIEW `v_student_info031` AS select `s`.`student_no` AS `student_no`,`s`.`student_name` AS `student_name`,`c`.`class_name` AS `class_name`,`m`.`major_name` AS `major_name`,`d`.`dept_name` AS `dept_name` from (((`students031` `s` left join `classes031` `c` on((`s`.`class_id` = `c`.`id`))) left join `majors031` `m` on((`c`.`major_id` = `m`.`id`))) left join `departments031` `d` on((`m`.`dept_id` = `d`.`id`)));

-- ----------------------------
-- Procedure structure for sp_student_transcript031
-- ----------------------------
DROP PROCEDURE IF EXISTS `sp_student_transcript031`;
delimiter ;;
CREATE PROCEDURE `sp_student_transcript031`(IN p_student_no VARCHAR(50))
BEGIN
    /*
        按输入的学号查询成绩明细与统计
        数据字典 D9 对应字段：
            DI-SP02 term
            DI-SP03 course_name
            DI-SP04 credits
            DI-SP05 score
            DI-SP06 grade_point
            DI-SP07 total_credits
            DI-SP08 passed_credits
            DI-SP09 weighted_avg_grade_point
    */

    SELECT 
        g.term AS term,
        c.course_name AS course_name,
        c.credits AS credits,
        g.score AS score,
        g.grade_point AS grade_point,

        -- 统计字段：总学分
        (SELECT SUM(c2.credits)
         FROM grades031 g2
         JOIN courses031 c2 ON g2.course_id = c2.id
         JOIN students031 s2 ON g2.student_id = s2.id
         WHERE s2.student_no = p_student_no) AS total_credits,

        -- 已通过学分（成绩 >= 60）
        (SELECT SUM(c3.credits)
         FROM grades031 g3
         JOIN courses031 c3 ON g3.course_id = c3.id
         JOIN students031 s3 ON g3.student_id = s3.id
         WHERE s3.student_no = p_student_no
           AND g3.score >= 60) AS passed_credits,

        -- 加权平均绩点（∑(绩点×学分)/∑学分）
        (SELECT 
            IFNULL(
                SUM(g4.grade_point * c4.credits) / NULLIF(SUM(c4.credits), 0),
                0
            )
         FROM grades031 g4
         JOIN courses031 c4 ON g4.course_id = c4.id
         JOIN students031 s4 ON g4.student_id = s4.id
         WHERE s4.student_no = p_student_no) AS weighted_avg_grade_point

    FROM grades031 g
    JOIN students031 s ON g.student_id = s.id
    JOIN courses031 c ON g.course_id = c.id
    WHERE s.student_no = p_student_no
    ORDER BY g.term, c.course_name;

END
;;
delimiter ;

-- ----------------------------
-- Triggers structure for table students031
-- ----------------------------
DROP TRIGGER IF EXISTS `tr_class_student_count031_insert`;
delimiter ;;
CREATE TRIGGER `tr_class_student_count031_insert` AFTER INSERT ON `students031` FOR EACH ROW BEGIN
    IF NEW.class_id IS NOT NULL THEN
        UPDATE classes031
        SET student_count = student_count + 1
        WHERE id = NEW.class_id;
    END IF;
END
;;
delimiter ;

-- ----------------------------
-- Triggers structure for table students031
-- ----------------------------
DROP TRIGGER IF EXISTS `tr_class_student_count031_update`;
delimiter ;;
CREATE TRIGGER `tr_class_student_count031_update` AFTER UPDATE ON `students031` FOR EACH ROW BEGIN
    -- 旧班级 -1
    IF OLD.class_id IS NOT NULL AND OLD.class_id <> NEW.class_id THEN
        UPDATE classes031
        SET student_count = student_count - 1
        WHERE id = OLD.class_id;
    END IF;

    -- 新班级 +1
    IF NEW.class_id IS NOT NULL AND OLD.class_id <> NEW.class_id THEN
        UPDATE classes031
        SET student_count = student_count + 1
        WHERE id = NEW.class_id;
    END IF;
END
;;
delimiter ;

-- ----------------------------
-- Triggers structure for table students031
-- ----------------------------
DROP TRIGGER IF EXISTS `tr_class_student_count031_delete`;
delimiter ;;
CREATE TRIGGER `tr_class_student_count031_delete` AFTER DELETE ON `students031` FOR EACH ROW BEGIN
    IF OLD.class_id IS NOT NULL THEN
        UPDATE classes031
        SET student_count = student_count - 1
        WHERE id = OLD.class_id;
    END IF;
END
;;
delimiter ;

SET FOREIGN_KEY_CHECKS = 1;
