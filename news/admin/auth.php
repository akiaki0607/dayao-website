<?php
/**
 * 管理员身份验证
 */

require_once '../config.php';

session_start();

/**
 * 检查是否已登录
 */
function checkAuth() {
    if (!isset($_SESSION[SESSION_NAME]) || $_SESSION[SESSION_NAME] !== true) {
        header('Location: login.php');
        exit;
    }
    
    // 检查会话是否过期（24小时）
    if (isset($_SESSION['login_time']) && (time() - $_SESSION['login_time']) > 86400) {
        session_destroy();
        header('Location: login.php?expired=1');
        exit;
    }
}

/**
 * 登出
 */
function logout() {
    session_destroy();
    header('Location: login.php');
    exit;
}

/**
 * 检查是否为AJAX请求
 */
function isAjaxRequest() {
    return isset($_SERVER['HTTP_X_REQUESTED_WITH']) && 
           strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) === 'xmlhttprequest';
}

/**
 * 返回JSON响应
 */
function jsonResponse($data, $status = 200) {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * 验证CSRF令牌
 */
function generateCSRFToken() {
    if (!isset($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

function verifyCSRFToken($token) {
    return isset($_SESSION['csrf_token']) && hash_equals($_SESSION['csrf_token'], $token);
}

// 处理登出请求
if (isset($_GET['action']) && $_GET['action'] === 'logout') {
    logout();
}

// 自动检查身份验证（除非是登录页面）
$currentFile = basename($_SERVER['PHP_SELF']);
if ($currentFile !== 'login.php') {
    checkAuth();
}
