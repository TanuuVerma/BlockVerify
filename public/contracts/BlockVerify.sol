// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
/// @title BlockVerify test-network registry
/// @notice Not deployed. Database registration does not execute this contract.
contract BlockVerify {
    struct Document { bytes32 sha256Hash; address issuer; string issuerReference; uint256 registeredAt; bool revoked; string revocationReason; uint256 revokedAt; }
    address public immutable administrator;
    mapping(address => bool) public authorizedIssuers;
    mapping(bytes32 => Document) private documents;
    event DocumentRegistered(string documentId, bytes32 sha256Hash, address indexed issuer, string issuerReference, uint256 registeredAt);
    event DocumentRevoked(string documentId, address indexed issuer, string reason, uint256 revokedAt);
    event IssuerAuthorization(address indexed issuer, bool authorized);
    constructor() { administrator = msg.sender; authorizedIssuers[msg.sender] = true; }
    function setIssuer(address issuer, bool authorized) external {
        require(msg.sender == administrator, "Administrator only");
        require(issuer != address(0), "Invalid issuer");
        authorizedIssuers[issuer] = authorized;
        emit IssuerAuthorization(issuer, authorized);
    }
    function registerDocument(string calldata documentId, bytes32 sha256Hash, string calldata issuerReference) external {
        require(authorizedIssuers[msg.sender], "Unauthorized issuer");
        require(bytes(documentId).length > 0 && sha256Hash != bytes32(0), "Invalid document");
        bytes32 key = keccak256(bytes(documentId));
        require(documents[key].registeredAt == 0, "Already registered");
        documents[key] = Document(sha256Hash, msg.sender, issuerReference, block.timestamp, false, "", 0);
        emit DocumentRegistered(documentId, sha256Hash, msg.sender, issuerReference, block.timestamp);
    }
    function revokeDocument(string calldata documentId, string calldata reason) external {
        Document storage d = documents[keccak256(bytes(documentId))];
        require(d.registeredAt > 0 && d.issuer == msg.sender, "Issuing account only");
        require(!d.revoked && bytes(reason).length > 0, "Already revoked or missing reason");
        d.revoked = true; d.revocationReason = reason; d.revokedAt = block.timestamp;
        emit DocumentRevoked(documentId, msg.sender, reason, block.timestamp);
    }
    function getDocument(string calldata documentId) external view returns (Document memory) { return documents[keccak256(bytes(documentId))]; }
    /// @return status 0 unregistered, 1 verified, 2 altered, 3 revoked.
    function verifyDocument(string calldata documentId, bytes32 suppliedHash) external view returns (uint8 status) {
        Document storage d = documents[keccak256(bytes(documentId))];
        if (d.registeredAt == 0) return 0;
        if (d.revoked) return 3;
        if (d.sha256Hash != suppliedHash) return 2;
        return 1;
    }
}
