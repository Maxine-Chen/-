package com.sms.student_management_system.service;

import com.sms.student_management_system.entity.TranscriptResult;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;

@Service
public class TranscriptService {

    private final JdbcTemplate jdbc;

    public TranscriptService(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public List<TranscriptResult> callTranscript(String studentNo) {
        // CALL sp_student_transcript031(?) 返回列顺序：term, course_name, credits, score, grade_point
        String sql = "CALL sp_student_transcript031(?)";
        return jdbc.query(sql, new Object[]{studentNo}, new RowMapper<TranscriptResult>() {
            @Override
            public TranscriptResult mapRow(ResultSet rs, int rowNum) throws SQLException {
                TranscriptResult t = new TranscriptResult();
                t.setTerm(rs.getString(1));
                t.setCourseName(rs.getString(2));
                t.setCredits(rs.getObject(3) == null ? null : rs.getInt(3));
                // score and grade_point may be decimal
                Object scoreObj = rs.getObject(4);
                if (scoreObj instanceof BigDecimal) t.setScore((BigDecimal) scoreObj);
                else if (scoreObj != null) t.setScore(new BigDecimal(rs.getString(4)));
                Object gpObj = rs.getObject(5);
                if (gpObj instanceof BigDecimal) t.setGradePoint((BigDecimal) gpObj);
                else if (gpObj != null) t.setGradePoint(new BigDecimal(rs.getString(5)));
                return t;
            }
        });
    }
}

